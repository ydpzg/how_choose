import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Check, ChartNoAxesColumnIncreasing, ChevronRight, Clock3,
  Crown, Flag, Globe2, Link2, LogOut, Mail, MessageCircle, MoreHorizontal, Pause, Play,
  Plus, Save, Share2, ThumbsDown, ThumbsUp, Trash2, TrendingUp, UserRound, X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import './index.css';

const params = new URLSearchParams(location.search);
const [, route = '', routeId = ''] = location.pathname.split('/');
const fragment = new URLSearchParams(location.hash.slice(1));
const manager = route === 'manage';
const pollId = routeId;
const pollPath = '/api/polls/' + encodeURIComponent(pollId);
const shareId = params.get('share');
const managerKey = fragment.get('key');
const uploadLimitMb = Number(document.querySelector('meta[name=upload-limit-mb]')?.content || 5);
const examples = ['周末去哪儿吃饭？', '聚餐选火锅还是烤肉？', '哪张照片更适合当头像？', '第一次约会穿哪套衣服？', '给朋友送哪份生日礼物？', '周末去爬山还是逛展？', '今晚看哪部电影？', '旅行第一站去哪座城市？', '新养的小猫叫什么名字？', '这两款包买哪个颜色？'];
const starterExamples = [
  { id: 'dinner', question: '周末聚餐吃什么？', options: ['火锅', '烧烤', '日料'] },
  { id: 'outing', question: '周六下午去哪儿？', options: ['逛展', '去公园散步', '看电影'] },
  { id: 'gift', question: '送朋友哪份生日礼物？', options: ['咖啡豆礼盒', '手作陶瓷杯'] }
];
function readPendingPublish() {
  try {
    const attempt = JSON.parse(sessionStorage.getItem('how-choose-pending-publish-v1'));
    const body = attempt?.body;
    if (!/^[\w-]{16,100}$/.test(attempt?.uid || '') || typeof body?.question !== 'string' ||
        typeof body.authorName !== 'string' || typeof body.publicListing !== 'boolean' ||
        !Array.isArray(body.options) || body.options.length < 2 || body.options.length > 4 ||
        !body.options.every(option => typeof option?.label === 'string' &&
          (option.uploadId === undefined || /^[\w-]{32}$/.test(option.uploadId)))) return null;
    return attempt;
  } catch { return null; }
}

async function api(path, { method = 'GET', body, headers = {} } = {}) {
  const raw = body instanceof File;
  const response = await fetch(path, {
    method,
    signal: AbortSignal.timeout(25000),
    headers: {
      ...(manager && managerKey ? { Authorization: 'Bearer ' + managerKey } : {}),
      ...(body !== undefined ? { 'Content-Type': raw ? 'application/octet-stream' : 'application/json' } : {}),
      ...headers
    },
    body: body === undefined || raw ? body : JSON.stringify(body)
  });
  if (response.status === 204) return;
  const data = await response.json();
  if (!response.ok) throw Object.assign(new Error(data.error || '请求暂时失败'), { status: response.status });
  return data;
}

function IconButton({ icon: Icon, children, ...props }) {
  return <Button {...props}><Icon aria-hidden="true" />{children}</Button>;
}
function PageTitle({ title, subtitle, className }) {
  return <header className={cn('stack gap-2', className)}><h1 className="page-title" tabIndex={-1}>{title}</h1>{subtitle && <p className="lede">{subtitle}</p>}</header>;
}
function Panel({ title, description, children, className, action }) {
  return <Card className={cn('panel', className)}><CardHeader className={cn('pb-3', action && 'panel-header-with-action')}>
    <div className="panel-heading-copy"><CardTitle>{title}</CardTitle>{description && <CardDescription>{description}</CardDescription>}</div>{action}
  </CardHeader><CardContent className="stack">{children}</CardContent></Card>;
}
function Notice({ children, tone = 'error', role = 'status' }) {
  if (!children) return null;
  return <p role={role} aria-live="polite" className={cn('text-sm leading-6', tone === 'error' ? 'text-destructive' : 'text-muted-foreground')}>{children}</p>;
}
function ActionButton({ icon: Icon, children, variant = 'secondary', ...props }) {
  return <Button type="button" variant={variant} {...props}>{Icon && <Icon aria-hidden="true" />}{children}</Button>;
}
function useAccountEntry() {
  useEffect(() => {
    const entry = document.querySelector('#account-entry');
    const refresh = () => api('/api/account?view=status').then(data => {
      if (entry) entry.textContent = data.signedIn ? data.email || '我的信息' : '登录';
    }).catch(() => { if (entry) entry.textContent = '登录'; });
    refresh();
    window.addEventListener('account-updated', refresh);
    return () => window.removeEventListener('account-updated', refresh);
  }, []);
}
function AppFrame({ children, narrow = false }) {
  return <main className={cn('page-shell main-content', narrow && 'narrow')} aria-busy="false">{children}</main>;
}
function RankIcon({ index }) {
  const classes = ['rank-number', index === 0 ? 'top-1' : index === 1 ? 'top-2' : index === 2 ? 'top-3' : ''];
  if (index === 0) return <span className={cn(classes)} aria-label="第 1 名"><Crown size={24} fill="currentColor" aria-hidden="true" /></span>;
  if (index === 1) return <span className={cn(classes)} aria-label="第 2 名"><Crown size={19} fill="currentColor" aria-hidden="true" /></span>;
  if (index === 2) return <span className={cn(classes)} aria-label="第 3 名"><Crown size={17} fill="currentColor" aria-hidden="true" /></span>;
  return <span className={cn(classes)} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>;
}
const rankingKinds = [
  ['popular', '访问最多次', TrendingUp], ['discussed', '理由最多', MessageCircle], ['latest', '最新', Clock3]
];
function RankingTabs({ selected, onChange }) {
  return <div className="row-actions" role="group" aria-label="切换榜单">
    {rankingKinds.map(([key, label, Icon]) => <Button key={key} type="button" size="sm" variant={selected === key ? 'default' : 'secondary'} aria-pressed={selected === key} onClick={() => onChange(key)}><Icon aria-hidden="true" />{label}</Button>)}
  </div>;
}
function RankingList({ entries, empty = '这里还没有公开的问题。' }) {
  if (!entries?.length) return <div className="empty stack"><p>{empty}</p><Button asChild><a href="/new"><Plus />发个问题</a></Button></div>;
  return <ol className="m-0 list-none p-0" aria-live="polite">{entries.map((entry, index) => <li key={entry.path}>
    <a href={entry.path} className="ranking-row"><RankIcon index={index} /><span className="ranking-title">{entry.question}</span>
      {entry.closed && <Badge variant="muted">投票已结束</Badge>}
      <span className="ranking-action">{entry.closed ? <ChartNoAxesColumnIncreasing size={15} /> : <Check size={15} />}{entry.closed ? '看结果' : '去投票'}</span>
    </a>
  </li>)}</ol>;
}
function StarterPanel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => setIndex(value => (value + 1) % starterExamples.length), 5000);
    return () => clearInterval(timer);
  }, [paused]);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = event => event.matches && setPaused(true);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  const item = starterExamples[index];
  return <Panel title="不知道怎么问？试试这些" className="starter-panel">
    <h3>{item.question}</h3>
    <ul className="starter-options list-none p-0">{item.options.map(option => <li key={option} className="starter-option"><span className="starter-radio" aria-hidden="true" />{option}</li>)}</ul>
    <Button asChild className="self-start"><a href={'/new?example=' + encodeURIComponent(item.id)}>用这个例子 <ArrowRight size={16} /></a></Button>
    <div className="row-actions"><ActionButton icon={ArrowLeft} variant="secondary" onClick={() => { setPaused(true); setIndex(value => (value + starterExamples.length - 1) % starterExamples.length); }}>上一个</ActionButton>
      <ActionButton icon={ArrowRight} variant="secondary" onClick={() => { setPaused(true); setIndex(value => (value + 1) % starterExamples.length); }}>下一个</ActionButton>
      <ActionButton icon={paused ? Play : Pause} variant="secondary" onClick={() => setPaused(value => !value)}>{paused ? '继续切换' : '暂停切换'}</ActionButton>
    </div>
  </Panel>;
}
function HomePage() {
  const [lists, setLists] = useState(null);
  const [selected, setSelected] = useState('popular');
  const [error, setError] = useState('');
  const load = useCallback(() => api('/api/home/rankings').then(value => { setLists(value); setError(''); }).catch(() => setError('榜单暂时没打开，请稍后再试。')), []);
  useEffect(() => { load(); }, [load]);
  return <AppFrame>
    <section className="hero"><div className="hero-grid"><div className="stack">
      <PageTitle title="拿不准？让陌生人替你选，从此不再纠结。" subtitle="发个问题，听听陌生人的选择和理由。" />
      <Button asChild variant="citrus" size="lg" className="self-start"><a href="/new"><Plus />发个问题</a></Button>
    </div><div className="hero-options" aria-hidden="true"><span className="hero-option"><span>A</span><small>火锅</small></span><span className="hero-option"><span>B</span><small>烧烤</small></span></div></div></section>
    <div className="home-columns">
      <Panel title="大家在选什么" className="home-ranking"><RankingTabs selected={selected} onChange={setSelected} />{error ? <div className="stack"><Notice>{error}</Notice><ActionButton variant="secondary" onClick={load}>再试一次</ActionButton></div> : lists ? <RankingList entries={lists[selected] || []} /> : <p className="hint" role="status">正在找大家公开的问题…</p>}</Panel>
      <StarterPanel />
    </div>
  </AppFrame>;
}

function CreatePage() {
  const starter = starterExamples.find(item => item.id === params.get('example'));
  const [placeholder] = useState(() => examples[Math.floor(Math.random() * examples.length)]);
  const [question, setQuestion] = useState('');
  const [authorName, setAuthorName] = useState(() => { try { return localStorage.getItem('how-choose-author-name') || ''; } catch { return ''; } });
  const [mode, setMode] = useState('text');
  const [options, setOptions] = useState(() => (starter?.options || ['', '']).map(label => ({ label, file: null, uploadId: undefined, preview: undefined })));
  const [publicListing, setPublicListing] = useState(true);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [attempt, setAttempt] = useState(readPendingPublish);
  const [published, setPublished] = useState(null);
  const questionRef = useRef(null);
  useEffect(() => {
    if (starter) setQuestion(starter.question);
    if (attempt) { setQuestion(attempt.body.question || ''); setAuthorName(attempt.body.authorName || ''); setPublicListing(Boolean(attempt.body.publicListing)); setOptions((attempt.body.options || []).map(item => ({ label: item.label, file: null, uploadId: item.uploadId }))); if (attempt.body.options?.some(item => item.uploadId)) setMode('image'); }
  }, []);
  function updateOption(index, values) {
    setOptions(current => current.map((option, at) => at === index ? { ...option, ...values } : option));
    setFieldErrors(current => ({ ...current, ['option-' + index]: '' }));
  }
  function validate() {
    const next = {};
    if (!question.trim()) next.question = '先写一句你想问的问题。';
    else if ([...question.trim()].length > 80) next.question = '问题最多 80 字，试着写短一点。';
    if ([...authorName.trim()].length > 30) next.authorName = '昵称最多 30 字，可以写短一点或留空。';
    options.forEach((option, index) => {
      const name = '选项 ' + 'ABCD'[index];
      if (mode === 'image' && !option.file && !option.uploadId) next['option-' + index] = '给' + name + '选一张图片。';
      else if (mode === 'image' && option.file?.size > uploadLimitMb * 1024 * 1024) next['option-' + index] = name + ' 的图片超过 ' + uploadLimitMb + ' MB，换张小一点的试试。';
      else if (mode === 'text' && !option.label.trim()) next['option-' + index] = '给' + name + '填点内容。';
      else if ([...option.label.trim()].length > 30) next['option-' + index] = name + '最多 30 字。';
    });
    setFieldErrors(next);
    return next;
  }
  async function publish(event) {
    event.preventDefault(); setError('');
    if (busy) return;
    if (!attempt) {
      const validation = validate();
      const firstError = Object.keys(validation)[0];
      if (firstError) {
        const optionIndex = Number(firstError.slice('option-'.length));
        const target = firstError === 'question' ? questionRef.current : firstError === 'authorName'
          ? document.querySelector('#author-name')
          : document.querySelectorAll(mode === 'image' ? 'input[type=file]' : '.option-card input[type=text]')[optionIndex];
        target?.focus();
        return;
      }
    }
    setBusy(true);
    let savedAttempt = attempt;
    try {
      if (!savedAttempt) {
        const withImages = mode === 'image';
        const uploaded = [];
        for (const option of options) {
          const uploadId = withImages ? option.uploadId || (await api('/api/uploads', { method: 'POST', body: option.file })).id : undefined;
          uploaded.push({ label: option.label.trim(), ...(uploadId ? { uploadId } : {}) });
        }
        savedAttempt = { uid: crypto.randomUUID(), body: { question: question.trim(), authorName: authorName.trim(), publicListing, source: params.get('from'), options: uploaded } };
        setAttempt(savedAttempt);
        try { sessionStorage.setItem('how-choose-pending-publish-v1', JSON.stringify(savedAttempt)); } catch { /* allow retry during this page session */ }
      }
      const result = await api('/api/polls', { method: 'POST', body: savedAttempt.body, headers: { 'Idempotency-Key': savedAttempt.uid } });
      try { savedAttempt.body.authorName ? localStorage.setItem('how-choose-author-name', savedAttempt.body.authorName) : localStorage.removeItem('how-choose-author-name'); } catch { /* optional convenience */ }
      try { sessionStorage.removeItem('how-choose-pending-publish-v1'); } catch { /* retry key is no longer needed */ }
      const management = '/manage/' + result.id + '#key=' + result.token;
      setPublished({ question: savedAttempt.body.question, options: savedAttempt.body.options, id: result.id, management, publicListing: savedAttempt.body.publicListing, accountOwned: result.accountOwned });
      setAttempt(null);
    } catch (cause) {
      setError(cause.message || '刚才没连上，试着再来一次。');
      if (cause.status === 400 || cause.status === 404) { setAttempt(null); try { sessionStorage.removeItem('how-choose-pending-publish-v1'); } catch {} }
    } finally { setBusy(false); }
  }
  if (published) return <AppFrame narrow><PageTitle title="发好了" subtitle={'分享投票链接，让更多人参与。' + (published.publicListing ? '这道题也会展示在首页，让更多人看见并投票。' : '') + (published.accountOwned ? '已保存到你的账号。' : '') + '管理链接留给自己，用来查看结果、公布选择或删除题目。'} />
    <Panel title={published.question}><ol className="list-decimal pl-5">{published.options.map((option, index) => <li key={index}>{option.label || 'ABCD'[index]}</li>)}</ol></Panel>
    <ShareLink label="投票链接" path={'/p/' + published.id} />
    <ShareLink label="管理链接" path={published.management} />
    <Button asChild><a href={published.management}><Save />去管理这道题</a></Button>
  </AppFrame>;
  return <AppFrame narrow><PageTitle title="发个问题" subtitle="写下你纠结的事，邀请大家帮你选。发布后可以分享链接，也可以展示在首页，听听更多人的想法。" />
    <p className="hint">发题无需登录。想跨设备管理题目？ <a className="underline underline-offset-4" href="/account">先登录</a></p>
    <form className="stack" onSubmit={publish}>
      <fieldset disabled={Boolean(attempt)} className="stack min-w-0 border-0 p-0">
      <Panel title="问题"><div className="stack"><Label htmlFor="question">你想让大家帮你选什么？</Label><Textarea id="question" ref={questionRef} rows={2} maxLength={80} placeholder={placeholder + '（按 Tab 填充）'} value={question} aria-invalid={Boolean(fieldErrors.question)} onChange={event => { setQuestion(event.target.value); setFieldErrors(current => ({ ...current, question: '' })); }} onKeyDown={event => { if (event.key === 'Tab' && !event.shiftKey && !event.altKey && !event.ctrlKey && !event.metaKey && !event.repeat && !event.nativeEvent.isComposing && !question.trim()) { event.preventDefault(); setQuestion(placeholder); setFieldErrors(current => ({ ...current, question: '' })); } }} />{fieldErrors.question && <Notice>{fieldErrors.question}</Notice>}<Button type="button" variant="secondary" className="self-start" disabled={Boolean(question.trim())} onClick={() => { setQuestion(placeholder); setFieldErrors(current => ({ ...current, question: '' })); questionRef.current?.focus(); }}><Plus />填入示例</Button></div></Panel>
      <Panel title="选项"><div className="stack"><div className="stack gap-2"><Label htmlFor="option-mode">用什么做选项？</Label><select id="option-mode" className="h-11 rounded-xl border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" value={mode} onChange={event => setMode(event.target.value)}><option value="text">纯文字</option><option value="image">图片</option></select></div>
        <p className="hint">{mode === 'image' ? `选 2–4 张图片，每张不超过 ${uploadLimitMb} MB，支持 JPEG、PNG 和 WebP。请只用你有权分享的照片，别放私人信息。投票链接可以转发。` : '写 2–4 个选项，每个最多 30 字。投票链接可以转发。'}</p>
        <div className={cn(mode === 'image' ? 'option-grid' : 'stack')}>
          {options.map((option, index) => <Card key={index} className="option-card"><CardContent className="stack p-3">
            {mode === 'image' && <>{option.preview ? <img className="option-image" src={option.preview} alt="选中的图片" /> : <div className="option-placeholder" aria-hidden="true">{option.uploadId ? '图片已上传' : 'ABCD'[index]}</div>}<Input type="file" accept="image/jpeg,image/png,image/webp" aria-invalid={Boolean(fieldErrors['option-' + index]) && !option.file && !option.uploadId} aria-label={'选项 ' + 'ABCD'[index] + ' 图片'} onChange={event => { const file = event.target.files?.[0]; if (option.preview) URL.revokeObjectURL(option.preview); updateOption(index, { file, uploadId: undefined, preview: file ? URL.createObjectURL(file) : undefined }); }} />{option.uploadId && !option.preview && <p className="hint">图片已上传，发布重试时会复用。</p>}</>}
            <Input maxLength={30} placeholder={'选项 ' + 'ABCD'[index]} aria-invalid={Boolean(fieldErrors['option-' + index]) && (mode === 'image' ? [...option.label.trim()].length > 30 : !option.label.trim() || [...option.label.trim()].length > 30)} aria-label={mode === 'image' ? '给选项 ' + 'ABCD'[index] + ' 起个名字' : '选项 ' + 'ABCD'[index]} value={option.label} required={mode === 'text'} onChange={event => updateOption(index, { label: event.target.value })} />
            {fieldErrors['option-' + index] && <Notice>{fieldErrors['option-' + index]}</Notice>}
            {options.length > 2 && <Button type="button" variant="ghost" className="self-start" onClick={() => { if (option.preview) URL.revokeObjectURL(option.preview); setOptions(current => current.filter((_, at) => at !== index)); }}><Trash2 />删掉这个选项</Button>}
          </CardContent></Card>)}
        </div>
        {options.length < 4 && <Button type="button" variant="secondary" className="self-start" onClick={() => setOptions(current => [...current, { label: '', file: null, uploadId: undefined }])}><Plus />加一个选项</Button>}
      </div></Panel>
      <Panel title="发起人"><div className="stack"><Label htmlFor="author-name">你的昵称（选填）</Label><Input id="author-name" maxLength={30} autoComplete="nickname" placeholder="比如小林" aria-invalid={Boolean(fieldErrors.authorName)} value={authorName} onChange={event => { setAuthorName(event.target.value); setFieldErrors(current => ({ ...current, authorName: '' })); }} />{fieldErrors.authorName && <Notice>{fieldErrors.authorName}</Notice>}<p className="hint">最多 30 字，打开投票链接的人能看到。</p>
        <div className="flex min-h-11 items-center gap-3"><Checkbox id="public-listing" checked={publicListing} onCheckedChange={value => setPublicListing(value === true)} /><Label className="checkbox-label" htmlFor="public-listing">在首页展示</Label></div>
        <p className="hint">默认勾选后，这道题会进入首页公开榜单，也可能被搜索引擎收录。任何人都可能看到题目、选项和你填写的昵称。取消勾选后，不会出现在首页或搜索结果中；拿到投票链接的人仍可打开。</p></div></Panel>
      </fieldset>
      {attempt && <p className="hint" role="status">刚才没能确认「{attempt.body.question}」有没有发出去。请重试，确认后就能拿到链接。</p>}
      <div className="stack"><Button type="submit" size="lg" disabled={busy}>{busy ? '正在发布…' : attempt ? '重试这道题' : '发布问题'} <Check /></Button><Notice>{error}</Notice></div>
    </form>
  </AppFrame>;
}
function ShareLink({ label, path, track }) {
  const [message, setMessage] = useState('');
  const value = new URL(path, location.origin).href;
  return <div className="stack gap-2"><Label>{label}</Label><div className="flex min-w-0 gap-2"><Input readOnly aria-label={label} value={value} onFocus={event => event.target.select()} /><Button type="button" variant="secondary" onClick={async () => { try { await navigator.clipboard.writeText(value); setMessage('链接已复制'); if (track) void track().catch(() => {}); } catch { setMessage('可以选中链接，手动复制。'); } }}><Link2 />复制链接</Button></div><Notice tone="muted">{message}</Notice></div>;
}

function usePoll() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const query = useMemo(() => { const value = new URLSearchParams(); if (shareId) value.set('share', shareId); if (manager) value.set('manage', '1'); return value.size ? '?' + value : ''; }, []);
  const refresh = useCallback(async () => { const next = await api(pollPath + query); setData(next); setError(''); return next; }, [query]);
  useEffect(() => { refresh().catch(setError); }, [refresh]);
  return { data, setData, error, setError, refresh };
}
function leadingSummary(data) {
  const max = Math.max(0, ...data.options.map(option => option.count || 0));
  const leaders = data.options.filter(option => option.count === max && max > 0);
  const finalChoice = data.options.find(option => option.id === data.final);
  const shown = finalChoice ? [finalChoice] : leaders;
  return { title: finalChoice ? '你最后选了' : leaders.length > 1 ? '票数并列第一' : '票数最高', answer: shown.map(option => option.label).join('、') || '还没有投票', tally: finalChoice ? finalChoice.count + ' 票' : leaders.length ? `${leaders.length > 1 ? '各 ' : ''}${max} 票 · ${leaders[0].percent}%` : '' };
}
function VoteAnimation({ formRef }) {
  const node = formRef.current?.querySelector('input[name=choice]:checked')?.closest('.option-card');
  const heading = document.querySelector('.poll-heading h1');
  if (!node || !heading || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate) return Promise.resolve();
  const from = node.getBoundingClientRect(); const to = heading.getBoundingClientRect();
  const startX = from.left + from.width / 2 - 9; const startY = from.top + from.height / 2 - 9;
  const endX = to.left + to.width / 2 - 9; const endY = to.top + to.height / 2 - 9;
  const ball = document.createElement('span'); ball.className = 'vote-ball'; document.body.append(ball);
  const animation = ball.animate([
    { transform: `translate3d(${startX}px,${startY}px,0) scale(.65)` },
    { transform: `translate3d(${startX + (endX - startX) * .46}px,${startY + (endY - startY) * .46 - 28}px,0) scale(1.12)`, offset: .48 },
    { transform: `translate3d(${endX}px,${endY - 5}px,0) scale(.86)`, offset: .82 },
    { transform: `translate3d(${endX}px,${endY}px,0) scale(.35)`, opacity: 0 }
  ], { duration: 620, easing: 'cubic-bezier(.22,.75,.3,1)' });
  return animation.finished.catch(() => {}).finally(() => ball.remove());
}
function PollPage() {
  const { data, error, setError, refresh } = usePoll();
  const [choice, setChoice] = useState('');
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [tab, setTab] = useState('popular');
  const formRef = useRef(null);
  const dialogRef = useRef(null);
  const related = useCallback(async () => {
    const rankings = await api('/api/home/rankings');
    const current = '/p/' + encodeURIComponent(pollId);
    return rankings[tab]?.filter(entry => entry.path !== current).slice(0, 3) || [];
  }, [tab]);
  if (error) {
    const message = error.status === 404 ? '这道题暂时打不开。' : error.status && error.status < 500 || error.name === 'Error'
      ? error.message : '刚才没能打开页面，请再试一次。';
    return <AppFrame narrow><PageTitle title={message} /><Button asChild className="self-start"><a href="/new">发个问题</a></Button></AppFrame>;
  }
  if (!data) return <AppFrame narrow><p role="status">正在打开这道题…</p></AppFrame>;
  const canVote = data.total === undefined;
  const canClose = manager && !data.closed;
  const imageOptions = data.options.some(option => option.hasImage);
  async function submit(event) {
    event.preventDefault(); setNotice(''); setError('');
    if (!choice || busy) return;
    if (canClose && !confirm('公布后，这道题就不能再投票了。打开投票链接的人都能看到你的选择。')) return;
    setBusy(true);
    try {
      if (canVote) await VoteAnimation({ formRef });
      await api(pollPath + (canClose ? '/close' : '/votes'), { method: 'POST', body: { choice, ...(canVote ? { share: shareId, reason } : {}) } });
      await refresh(); setChoice(''); setReason('');
    } catch (cause) { setNotice(cause.message || '刚才没连上，试着再来一次。'); }
    finally { setBusy(false); }
  }
  const summary = leadingSummary(data);
  const hasResults = data.total !== undefined && data.total > 0;
  const bestCount = hasResults ? Math.max(...data.options.map(option => option.count || 0)) : 0;
  const leadingOptions = hasResults ? data.options.filter(option => option.count === bestCount) : [];
  return <AppFrame narrow>
    <div className="poll-heading stack gap-2"><Badge variant="secondary" className="poll-state">{data.closed ? '投票已结束' : '可以投票'}</Badge><div className="poll-title-row"><PageTitle title={data.question} subtitle={data.closed ? '结束于 ' + new Date(data.closed).toLocaleString('zh-CN') : canVote ? '你会选哪个？' : undefined} /><QuestionActions data={data} refresh={refresh} setNotice={setNotice} /></div>
      {hasResults && <div className="current-leader"><Badge variant="citrus"><Crown size={15} aria-hidden="true" />目前答案</Badge><strong>{leadingOptions.map(option => option.label).join('、')}</strong>{leadingOptions.length > 1 && <span className="hint">票数并列</span>}</div>}
      {data.authorName && <p className="author-line"><span className="hint">发起人</span><Badge variant="secondary">{data.authorName}</Badge></p>}</div>
    {manager && <Card className="panel lead-option"><CardContent className="stack items-start py-8"><h2>{summary.title}</h2><p className="big-option">{summary.answer}</p>{summary.tally && <p className="hint">{summary.tally}</p>}</CardContent></Card>}
    <form ref={formRef} onSubmit={submit} className="panel">
      <Card><CardContent className="stack p-4 sm:p-6">
        {data.total !== undefined && <h2>{data.total ? '共 ' + data.total + ' 票' : '还没有投票'}</h2>}
        <div className={cn(imageOptions ? 'option-grid' : 'stack gap-2')}>
          {data.options.map(option => {
            const selectable = data.total === undefined || (manager && !data.closed);
            const final = option.id === data.final;
            const leading = hasResults && option.count === bestCount;
            return <label key={option.id} className={cn('option-card block overflow-hidden rounded-2xl border border-border bg-card', selectable && 'cursor-pointer', leading && 'is-leading')}>
              {option.hasImage && <img className="option-image" src={pollPath + '/images/' + option.id} alt={'选项 ' + option.label} />}
              <span className="stack flex-row items-center gap-3 p-4"><span className="flex min-w-0 flex-1 flex-wrap items-center gap-2 font-semibold">{selectable && <input type="radio" name="choice" value={option.id} checked={choice === option.id} onChange={() => setChoice(option.id)} required className="size-5 shrink-0 accent-primary" />}{option.label}{leading && <Badge variant="citrus">目前领先</Badge>}{final && <Badge variant="secondary">{manager ? '你最后选了' : '发题人选了这个'}</Badge>}</span></span>
              {data.total !== undefined && <span className="stack gap-1 px-4 pb-4"><span className="text-sm text-muted-foreground">{option.count} 票 · {option.percent}%</span><Progress value={option.percent} aria-label={option.label + ' 得票比例'} /></span>}
            </label>;
          })}
        </div>
        {canVote && <div className="stack gap-2"><Label htmlFor="vote-reason">为什么选这个？（选填）</Label><Textarea id="vote-reason" rows={2} maxLength={120} value={reason} onChange={event => setReason(event.target.value)} /><p className="hint">{data.aiEnabled ? '理由将在结果页公开，可能用于该题的 AI 反馈摘要。请避免填写私人资料。' : '最多 120 字。理由会显示在结果里，请别留下联系方式等个人信息。'}</p></div>}
        {(canVote || canClose) && <Button type="submit" size="lg" disabled={!choice || busy} className="w-full sm:w-auto sm:self-start">{busy ? '请稍等…' : canClose ? '公布我的选择' : '投这一票'} <Check /></Button>}
        <Notice>{notice || error}</Notice>
      </CardContent></Card>
    </form>
    {data.reasons?.length > 0 && <Reasons data={data} refresh={refresh} setNotice={setNotice} />}
    {data.total !== undefined && <QuestionFeedback data={data} refresh={refresh} setNotice={setNotice} />}
    {manager && <ManagerPanels data={data} refresh={refresh} setNotice={setNotice} dialogRef={dialogRef} />}
    {!manager && data.total !== undefined && <Panel title="再看看其他人正在纠结什么" description="大家也在帮其他人做选择。" action={<Button asChild variant="secondary" size="icon"><a href="/" aria-label="去首页看完整榜单" title="去首页看完整榜单"><ArrowUpRight /></a></Button>}><RelatedPolls selected={tab} onChange={setTab} loader={related} /></Panel>}
    {!manager && <div className="row-actions panel"><Button asChild variant="secondary"><a href={'/new?from=' + encodeURIComponent(pollId)}><Plus />我也想发个问题</a></Button><ReportControl /></div>}
  </AppFrame>;
}

function Reasons({ data, refresh, setNotice }) {
  const [busyId, setBusyId] = useState('');
  async function reactTo(item, value) {
    setBusyId(item.id); setNotice('');
    try { await api(pollPath + '/votes/' + item.id + '/reaction', { method: 'POST', body: { value: item.myReaction === value ? 0 : value } }); await refresh(); }
    catch (cause) { setNotice(cause.message); }
    finally { setBusyId(''); }
  }
  async function remove(item) {
    if (!confirm('删除这条理由吗？')) return;
    setBusyId(item.id); setNotice('');
    try { await api(pollPath + '/votes/' + item.id + '/reason', { method: 'DELETE' }); setNotice('这条理由已删除。'); await refresh(); }
    catch (cause) { setNotice(cause.message); }
    finally { setBusyId(''); }
  }
  return <Panel title="大家的理由"><ul className="m-0 list-none p-0">{data.reasons.map(item => {
    const option = data.options.find(value => value.id === item.choice)?.label;
    return <li className="reason-item" key={item.id}><div className="reason-content stack gap-1">
      <div className="flex flex-wrap items-center gap-2"><strong>{option}</strong></div><p>{item.reason}</p>
      <div className="reason-meta"><span><UserRound size={14} aria-hidden="true" />{item.authorName || '匿名用户'}</span><time dateTime={new Date(item.created).toISOString()}><Clock3 size={14} aria-hidden="true" />{new Date(item.created).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</time></div>
    </div><div className="reason-actions" role="group" aria-label="理由操作"><div className="reaction-group">
      <span className="reaction-tooltip" data-tooltip="赞同这条理由"><Button type="button" size="sm" variant={item.myReaction === 1 ? 'default' : 'secondary'} className="reaction-icon-button" disabled={busyId === item.id} aria-pressed={item.myReaction === 1} aria-label={'赞同这条理由，' + item.likes + ' 人'} onClick={() => reactTo(item, 1)}><ThumbsUp /><span>{item.likes}</span></Button></span>
      <span className="reaction-tooltip" data-tooltip="不赞同这条理由"><Button type="button" size="sm" variant={item.myReaction === -1 ? 'default' : 'secondary'} className="reaction-icon-button" disabled={busyId === item.id} aria-pressed={item.myReaction === -1} aria-label={'不赞同这条理由，' + item.dislikes + ' 人'} onClick={() => reactTo(item, -1)}><ThumbsDown /><span>{item.dislikes}</span></Button></span>
    </div>{item.removable && <span className="reaction-tooltip" data-tooltip="删除这条理由"><Button type="button" size="icon" variant="destructive" disabled={busyId === item.id} aria-label="删除这条理由" onClick={() => remove(item)}><Trash2 /></Button></span>}</div></li>;
  })}</ul></Panel>;
}
function QuestionFeedback({ data, refresh, setNotice }) {
  const ownFeedback = data.questionFeedback?.find(item => item.removable);
  const [message, setMessage] = useState(() => ownFeedback?.message || '');
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    if (!message.trim() || busy) return;
    setBusy(true); setNotice('');
    try { await api(pollPath + '/feedback', { method: 'POST', body: { message } }); await refresh(); setNotice('问题反馈已保存。'); }
    catch (cause) { setNotice(cause.message || '反馈暂时未能保存。'); }
    finally { setBusy(false); }
  }
  async function react(item, value) {
    try { await api(pollPath + '/feedback/' + item.id + '/reaction', { method: 'POST', body: { value: item.myReaction === value ? 0 : value } }); await refresh(); }
    catch (cause) { setNotice(cause.message || '操作暂时未能完成。'); }
  }
  return <Panel title="对这道问题的反馈" description="说说题目是否清楚、选项是否合适。">
    <form className="stack" onSubmit={submit}><Textarea rows={3} maxLength={200} value={message} onChange={event => setMessage(event.target.value)} placeholder="写下你对这道问题的看法，最多 200 字" aria-label="对这道问题的反馈" />
      <Button type="submit" disabled={!message.trim() || busy} className="self-start">{busy ? '正在保存…' : ownFeedback ? '更新我的反馈' : '提交反馈'}</Button></form>
    {data.questionFeedback?.length > 0 && <ul className="question-feedback-list m-0 list-none p-0">{data.questionFeedback.map(item => <li className="question-feedback-item" key={item.id}>
      <p className="whitespace-pre-wrap break-words">{item.message}</p>
      <div className="reason-meta"><span><UserRound size={14} aria-hidden="true" />{item.authorName || '匿名用户'}</span><time dateTime={new Date(item.created).toISOString()}><Clock3 size={14} aria-hidden="true" />{new Date(item.created).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</time></div>
      <div className="reaction-group"><span className="reaction-tooltip" data-tooltip="赞同这条反馈"><Button type="button" size="sm" variant={item.myReaction === 1 ? 'default' : 'secondary'} className="reaction-icon-button" aria-pressed={item.myReaction === 1} aria-label={'赞同这条反馈，' + item.likes + ' 人'} onClick={() => react(item, 1)}><ThumbsUp /><span>{item.likes}</span></Button></span>
        <span className="reaction-tooltip" data-tooltip="不赞同这条反馈"><Button type="button" size="sm" variant={item.myReaction === -1 ? 'default' : 'secondary'} className="reaction-icon-button" aria-pressed={item.myReaction === -1} aria-label={'不赞同这条反馈，' + item.dislikes + ' 人'} onClick={() => react(item, -1)}><ThumbsDown /><span>{item.dislikes}</span></Button></span></div>
    </li>)}</ul>}
  </Panel>;
}
function RelatedPolls({ selected, onChange, loader }) {
  const [entries, setEntries] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { let active = true; setEntries(null); loader().then(value => { if (active) { setEntries(value); setError(''); } }).catch(() => { if (active) setError('暂时无法读取其他题目。'); }); return () => { active = false; }; }, [loader, selected]);
  return <div className="stack"><RankingTabs selected={selected} onChange={onChange} />{error ? <Notice>{error}</Notice> : !entries ? <p className="hint">正在加载榜单…</p> : <RankingList entries={entries} empty="这个榜单暂时没有其他题目，换个榜单看看。" />}</div>;
}
function QuestionActions({ data, refresh, setNotice }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  async function react(value) {
    setBusy(true); setNotice('');
    try { await api(pollPath + '/reaction', { method: 'POST', body: { value: data.questionReaction === value ? 0 : value } }); await refresh(); }
    catch (cause) { setNotice(cause.message || '操作暂时未能完成。'); }
    finally { setBusy(false); }
  }
  return <div className="question-menu"><Button type="button" variant="secondary" size="icon" aria-label="更多问题操作" aria-expanded={open} onClick={() => setOpen(value => !value)}><MoreHorizontal /></Button>
    {open && <div className="question-menu-popover" aria-label="问题操作"><Button type="button" size="sm" variant={data.questionReaction === 1 ? 'default' : 'secondary'} aria-pressed={data.questionReaction === 1} disabled={busy} onClick={() => react(1)}><ThumbsUp />点赞 <span>{data.questionLikes}</span></Button>
      <Button type="button" size="sm" variant={data.questionReaction === -1 ? 'default' : 'secondary'} aria-pressed={data.questionReaction === -1} disabled={busy} onClick={() => react(-1)}><ThumbsDown />踩 <span>{data.questionDislikes}</span></Button><ReportControl /></div>}
  </div>;
}
function ReportControl() {
  const ref = useRef(null);
  const [reason, setReason] = useState('');
  const [notice, setNotice] = useState('');
  const [done, setDone] = useState(false);
  async function submit(event) {
    event.preventDefault(); setNotice('');
    try { const receipt = await api(pollPath + '/reports', { method: 'POST', body: { reason } }); setDone(true); setNotice('收到你的举报了。编号 ' + receipt.id + '。'); }
    catch (cause) { setNotice(cause.message); }
  }
  return <><Button type="button" size="sm" variant="secondary" onClick={() => ref.current?.showModal()}><Flag />投诉</Button>
    <dialog ref={ref} className="dialog-shell" aria-labelledby="report-dialog-title"><form onSubmit={submit} className="stack">
      <div className="flex items-start justify-between gap-3"><h2 id="report-dialog-title">举报这道题</h2><Button type="button" variant="ghost" size="icon" aria-label="关闭" onClick={() => ref.current?.close()}><X /></Button></div>
      {done ? <Notice tone="muted">{notice}</Notice> : <><div className="stack gap-2"><Label htmlFor="report-reason">发生了什么？</Label><Textarea id="report-reason" maxLength={200} rows={3} required value={reason} onChange={event => setReason(event.target.value)} /></div><Button type="submit"><Flag />发送举报</Button><Notice>{notice}</Notice></>}
    </form></dialog></>;
}
function ManagerPanels({ data, refresh, setNotice, dialogRef }) {
  const [localNotice, setLocalNotice] = useState('');
  const [relatedActionBusy, setRelatedActionBusy] = useState(false);
  const [dialogContent, setDialogContent] = useState(null);
  const [deleted, setDeleted] = useState(false);
  const summary = leadingSummary(data);
  async function act(task) { setRelatedActionBusy(true); setLocalNotice(''); try { await task(); } catch (cause) { setLocalNotice(cause.message || '操作暂时失败。'); } finally { setRelatedActionBusy(false); } }
  if (deleted) return <Panel title="这道题已删除"><Button asChild><a href="/new"><Plus />发个问题</a></Button></Panel>;
  return <div className="stack">
    {data.claimable && <Panel title="跨设备管理" description="把这道题加进账号，换个设备也能管理。原管理链接仍然有效。">
      {data.canClaim ? <ActionButton icon={Save} disabled={relatedActionBusy} onClick={() => act(async () => { await api(pollPath + '/claim', { method: 'POST' }); await refresh(); })}>加进我的题目</ActionButton>
        : <><ActionButton icon={UserRound} onClick={() => { setDialogContent(<LoginForm onSignedIn={async () => { dialogRef.current?.close(); await refresh(); }} />); dialogRef.current?.showModal(); }}>登录后绑定</ActionButton></>}
      <Notice>{localNotice}</Notice>
    </Panel>}
    {data.accountOwned && !data.claimable && <Panel title="账号管理"><p>这道题已保存到你的账号。</p><Button asChild variant="secondary"><a href="/account"><UserRound />我的信息</a></Button></Panel>}
    {data.publicListing && <Panel title="首页展示"><p className="hint">撤下后，首页就看不到这道题了。已经发出去的投票链接还能打开。</p><ActionButton variant="secondary" disabled={relatedActionBusy} onClick={() => act(async () => { await api(pollPath + '/public-listing', { method: 'DELETE' }); await refresh(); })}>从首页撤下</ActionButton><Notice>{localNotice}</Notice></Panel>}
    {data.aiEnabled && <><AiPanel data={data} kind="judgment" /><AiPanel data={data} kind="feedback" /></>}
    <SharePanel data={data} setNotice={setNotice} refresh={refresh} />
    <Panel title="管理这道题"><p className="hint">删除后，投票链接和图片会立即失效。</p><Button type="button" variant="destructive" disabled={relatedActionBusy} onClick={() => { if (confirm('要删除这道题吗？删除后，投票链接和图片会立即失效。')) act(async () => { await api(pollPath, { method: 'DELETE' }); setDeleted(true); }); }}><Trash2 />删除这道题</Button><Notice>{localNotice}</Notice></Panel>
    <dialog ref={dialogRef} className="dialog-shell" aria-label="邮箱登录">{dialogContent}<Button type="button" variant="secondary" onClick={() => dialogRef.current?.close()}>关闭</Button></dialog>
  </div>;
}
function SharePanel({ data, refresh }) {
  const [notice, setNotice] = useState('');
  const channels = { wechat: '微信', generic: '普通分享', unknown: '来源不明' };
  return <Panel title="分享投票链接"><div className="stack">
    <Button type="button" variant="secondary" className="self-start" onClick={async event => { const control = event.currentTarget; control.disabled = true; try { await api(pollPath + '/share-links', { method: 'POST', body: { channel: 'wechat' } }); await refresh(); } catch (cause) { setNotice(cause.message); } finally { control.disabled = false; } }}><Share2 />生成微信分享链接</Button>
    <ShareLink label="投票链接" path={'/p/' + pollId} />
    {data.shares.filter(item => !item.revoked).map(share => <div key={share.id} className="stack border-t border-border pt-4"><ShareLink label={channels[share.channel] + '分享链接'} path={'/s/' + share.id} track={() => api(pollPath + '/share-links/' + share.id + '/copy', { method: 'POST' })} /><Button type="button" variant="secondary" className="self-start" onClick={async event => { const button = event.currentTarget; if (!confirm('停用后，收到这个链接的人就打不开了。')) return; button.disabled = true; try { await api(pollPath + '/share-links/' + share.id, { method: 'DELETE' }); await refresh(); } catch (cause) { setNotice(cause.message); } finally { button.disabled = false; } }}><X />停用这个链接</Button></div>)}
    {Object.entries(channels).map(([channel, label]) => { const metrics = data.channels.filter(metric => metric.channel === channel); if (!metrics.length) return null; const count = kind => metrics.filter(metric => metric.kind === kind).reduce((sum, metric) => sum + metric.n, 0); const choices = data.options.map(option => option.label + ' ' + (metrics.find(metric => metric.choice === option.id)?.n || 0) + ' 票').join(' / '); return <p key={channel} className="hint border-t border-border pt-3">{label} · {count('open')} 个浏览器打开 · {count('vote')} 票 · 结束后 {count('closed-result')} 个浏览器回来查看<br />{choices}</p>; })}
    <Notice>{notice}</Notice>
  </div></Panel>;
}
function AiPanel({ data, kind }) {
  const judgment = kind === 'judgment';
  const hasImages = judgment && data.options.some(option => option.hasImage);
  const [context, setContext] = useState('');
  const [includeImages, setIncludeImages] = useState(false);
  const [consent, setConsent] = useState(false);
  const [output, setOutput] = useState(data.ai?.find(item => item.kind === kind));
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault(); setBusy(true); setNotice('');
    try { const result = await api(pollPath + '/ai/' + kind, { method: 'POST', body: { consent, ...(judgment ? { context, includeImages: hasImages && includeImages } : {}) } }); setOutput(result); }
    catch (cause) { setNotice(cause.message); }
    finally { setBusy(false); }
  }
  const label = number => data.options[number - 1]?.label;
  return <Panel title={judgment ? 'AI 建议' : 'AI 反馈摘要'}>
    <form className="stack" onSubmit={submit}>
      {judgment && <div className="stack gap-2"><Label htmlFor={'context-' + kind}>补充条件（选填）</Label><Textarea id={'context-' + kind} rows={2} maxLength={500} placeholder="例如：预算 200 元，适合通勤" value={context} onChange={event => setContext(event.target.value)} /></div>}
      {hasImages && <div className="flex min-h-11 items-center gap-3"><Checkbox id={'include-images-' + kind} checked={includeImages} onCheckedChange={value => setIncludeImages(value === true)} /><Label className="checkbox-label" htmlFor={'include-images-' + kind}>同时提交候选图片</Label></div>}
      <div className="flex min-h-11 items-start gap-3"><Checkbox id={'ai-consent-' + kind} checked={consent} onCheckedChange={value => setConsent(value === true)} /><Label className="checkbox-label leading-6" htmlFor={'ai-consent-' + kind}>{judgment ? '同意把题目、选项、补充条件和勾选的图片提交给模型服务' : '同意把题目、选项、票数和理由文本提交给模型服务'}</Label></div>
      <Button type="submit" disabled={busy || !consent} className="self-start">{judgment ? '生成建议' : '生成或刷新摘要'}</Button><Notice>{notice}</Notice>
    </form>
    {output && <div className="stack border-t border-border pt-4" aria-live="polite"><p className="hint">生成于 {new Date(output.timestamp).toLocaleString('zh-CN')}{output.stale ? ' · 投票或理由已更新，可重新生成' : ''}</p>
      {judgment ? <><h3>{output.recommendation === null ? '暂时无法推荐' : '建议选择 ' + label(output.recommendation)}</h3><p>{output.rationale}</p>{output.tradeoffs?.length > 0 && <><h3>选项取舍</h3><ul>{output.tradeoffs.map((item, index) => <li key={index}>{label(item.option)} · {item.text}</li>)}</ul></>}{output.missing?.length > 0 && <><h3>待确认</h3><ul>{output.missing.map((item, index) => <li key={index}>{item}</li>)}</ul></>}</>
        : <><p>共 {output.total} 票，{output.reasonCount} 条理由{output.analyzedCount < output.reasonCount ? '，本次分析其中 ' + output.analyzedCount + ' 条' : ''}</p>{!output.reasonCount && <><p>暂无文字理由。</p><ul>{output.counts?.map((count, index) => <li key={index}>{label(index + 1)} · {count} 票</li>)}</ul></>}{[['共同关注点', output.themes], ['主要分歧', output.disagreements]].map(([name, items]) => items?.length > 0 && <section key={name}><h3>{name}</h3><ul>{items.map((item, index) => <li key={index}><p>{item.text}</p><details><summary>查看对应理由</summary><ul>{item.references.map(number => <li key={number}>{output.references[number - 1]}</li>)}</ul></details></li>)}</ul></section>)}</>}
    </div>}
  </Panel>;
}

function LoginForm({ onSignedIn }) {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const emailRef = useRef(null);
  async function send() {
    if (!emailRef.current?.reportValidity()) return;
    setBusy(true); setNotice('');
    try { await api('/api/auth/otp', { method: 'POST', body: { email } }); setSent(true); setNotice('请查收登录邮件。如果收到验证码，在这里输入。如果收到登录链接，请用当前浏览器打开。'); }
    catch (cause) { setNotice(cause.message); }
    finally { setBusy(false); }
  }
  async function verify(event) {
    event.preventDefault();
    if (!sent) return send();
    setBusy(true); setNotice('');
    try { await api('/api/auth/verify', { method: 'POST', body: { email, code } }); window.dispatchEvent(new Event('account-updated')); await onSignedIn(); }
    catch (cause) { setNotice(cause.message); }
    finally { setBusy(false); }
  }
  return <form className="stack" onSubmit={verify}>
    <div className="stack gap-2"><Label htmlFor="login-email">邮箱</Label><Input ref={emailRef} id="login-email" type="email" autoComplete="email" required readOnly={sent} value={email} onChange={event => setEmail(event.target.value)} /></div>
    {sent && <div className="stack gap-2"><Label htmlFor="login-code">邮件验证码</Label><Input id="login-code" inputMode="numeric" autoComplete="one-time-code" maxLength={10} pattern="[0-9]{6,10}" required value={code} onChange={event => setCode(event.target.value)} /><p className="hint">收到登录链接时，点击邮件里的链接即可完成登录。</p></div>}
    <div className="row-actions"><Button type="button" variant="secondary" disabled={busy} onClick={send}><Mail />{sent ? '重新发送登录邮件' : '发送登录邮件'}</Button>{sent && <Button type="button" variant="ghost" onClick={() => { setSent(false); setCode(''); setNotice(''); }}>换个邮箱</Button>}</div>
    {sent && <Button type="submit" disabled={busy}>{busy ? '正在登录…' : '登录'}</Button>}<Notice>{notice}</Notice>
  </form>;
}

function AccountPage() {
  const [account, setAccount] = useState(null);
  const [history, setHistory] = useState(null);
  const [notice, setNotice] = useState('');
  const questionsPage = Math.max(1, Number(params.get('questionsPage')) || 1);
  const participatedPage = Math.max(1, Number(params.get('participatedPage')) || 1);
  const load = useCallback(async () => {
    const who = await api('/api/account'); setAccount(who);
    if (who.email) setHistory(await api('/api/account/polls?questionsPage=' + questionsPage + '&participatedPage=' + participatedPage));
  }, []);
  useEffect(() => { load().catch(cause => setNotice(cause.message)); }, [load]);
  async function logout() { await api('/api/auth/logout', { method: 'POST' }); setAccount({ enabled: true, email: '' }); setHistory(null); }
  if (!account) return <AppFrame narrow><PageTitle title="我的信息" subtitle="正在查看登录状态。" /><Notice>{notice}</Notice></AppFrame>;
  return <AppFrame narrow><PageTitle title="我的信息" subtitle="登录后，换个设备也能管理保存到账号里的题目。" />
    {!account.enabled ? <Panel title="邮箱登录"><p>邮箱登录暂未开放。</p><Button asChild><a href="/new"><Plus />发个问题</a></Button></Panel>
      : !account.email ? <Panel title="邮箱登录"><LoginForm onSignedIn={() => { location.reload(); }} /></Panel>
        : <div className="stack">
          <Panel title="账号"><p className="account-email"><strong>登录邮箱</strong> · {account.email}</p><Button type="button" variant="secondary" className="self-start" onClick={() => logout().catch(cause => setNotice(cause.message))}><LogOut />退出登录</Button><Notice>{notice}</Notice></Panel>
          {history && <>
            <HistorySection title="我参与过的投票" items={history.participated} currentPage={history.participatedPage} hasNext={history.participatedHasNext} makeHref={page => '/account?questionsPage=' + history.questionsPage + '&participatedPage=' + page} empty="你参与过的投票会显示在这里。" participated />
            <HistorySection title="我的问题足迹" items={history.polls} currentPage={history.questionsPage} hasNext={history.questionsHasNext} makeHref={page => '/account?questionsPage=' + page + '&participatedPage=' + history.participatedPage} empty="你发起的问题会显示在这里。登录后发布的问题，以及当前浏览器里发起的问题都会收录。" />
          </>}
        </div>}
  </AppFrame>;
}
function HistorySection({ title, items = [], currentPage, hasNext, makeHref, empty, participated = false }) {
  const dateLabel = timestamp => new Date(timestamp).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  return <Panel title={title}>
    {items.length ? <ul className="m-0 list-none divide-y divide-border p-0">{items.map(item => {
      const href = participated ? '/p/' + encodeURIComponent(item.id) : (item.account_owned ? '/manage/' : '/p/') + encodeURIComponent(item.id);
      return <li key={item.id} className="flex min-w-0 items-center justify-between gap-2 py-3"><div className="min-w-0 flex-1"><a className="inline-block min-h-11 py-2 font-semibold underline-offset-4 hover:underline [overflow-wrap:anywhere]" href={href}>{item.question}</a><span className="block text-sm text-muted-foreground">{dateLabel(item.created)}{participated ? ' · ' + (item.chosen ? '你选了：' + item.chosen : '你的选择已记录') : ''}</span></div><Badge variant="muted" className="shrink-0">{item.closed ? '投票已结束' : participated ? '进行中' : '可以投票'}</Badge></li>;
    })}</ul> : <p className="hint">{empty}</p>}
    {(currentPage > 1 || hasNext) && <nav className="row-actions" aria-label={title + '分页'}>{currentPage > 1 && <Button asChild variant="secondary"><a href={makeHref(currentPage - 1)}><ArrowLeft />上一页</a></Button>}<span className="hint">第 {currentPage} 页</span>{hasNext && <Button asChild variant="secondary"><a href={makeHref(currentPage + 1)}>下一页<ArrowRight /></a></Button>}</nav>}
    {participated && <Button asChild variant="secondary" className="self-start"><a href="/"><ArrowRight />去看看大家在选什么</a></Button>}
    {!participated && <p className="hint">账号里的题目可直接管理。当前浏览器发起但尚未加入账号的旧题，请用原管理链接管理或认领。</p>}
    {!participated && <Button asChild className="self-start"><a href="/new"><Plus />发个问题</a></Button>}
  </Panel>;
}

function OperationsPage() {
  const [token, setToken] = useState('');
  const [reports, setReports] = useState(null);
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  async function load() {
    setBusy(true); setNotice('');
    try { setReports(await api('/api/ops/reports', { headers: { Authorization: 'Bearer ' + token } })); }
    catch (cause) { setNotice(cause.message); }
    finally { setBusy(false); }
  }
  async function takeDown(report) {
    if (!confirm('要下架这道题吗？下架后，别人将无法再打开它。')) return;
    setBusy(true);
    try { await api('/api/ops/polls/' + report.poll + '/takedown', { method: 'POST', headers: { Authorization: 'Bearer ' + token } }); await load(); }
    catch (cause) { setNotice(cause.message); setBusy(false); }
  }
  return <AppFrame narrow><PageTitle title="处理举报" />
    <Panel title="运营凭证"><div className="stack"><Label htmlFor="operator-token">运营凭证</Label><Input id="operator-token" type="password" autoComplete="off" value={token} onChange={event => setToken(event.target.value)} /><Button type="button" className="self-start" disabled={busy || !token} onClick={load}>查看举报</Button><Notice>{notice}</Notice></div></Panel>
    {reports && <Panel title="收到的举报">{reports.length ? <ul className="m-0 list-none divide-y divide-border p-0">{reports.map(report => <li key={report.id} className="stack py-4"><p>{report.reason}</p><p className="hint">{report.poll}</p><div className="row-actions"><Button asChild variant="secondary"><a href={'/p/' + report.poll}>查看题目</a></Button>{report.handled ? <Badge variant="muted">已处理</Badge> : <Button variant="destructive" disabled={busy} onClick={() => takeDown(report)}><Trash2 />下架这道题</Button>}</div></li>)}</ul> : <p className="hint">还没有举报</p>}</Panel>}
  </AppFrame>;
}
function PrivacyPage() {
  return <AppFrame narrow><PageTitle title="隐私说明" />
    <Panel title="我们会记录什么"><p>我们会记录题目、选项、上传的图片、你填写的昵称、投票和理由，以及分享链接的打开和回访。匿名浏览器标识用于限制每个浏览器投一票。这些信息也用于展示结果和统计分享情况。</p>
      <p>邮箱用于验证码登录和管理账号里的题目。邮箱不会显示在投票页，登录会话最长保留 7 天。</p>
      <p>题目保留 30 天。删除或到期后链接立即失效，题目数据和图片会在 7 天内清理。你可以在结果页删除自己写的理由。发题人可以用管理链接删除整道题。</p>
      <p>发题时可以选择把问题放到首页，让首页访客也能打开。需要撤下时，用管理链接操作。</p>
      <p>如果发现隐私或内容问题，可以在题目页选择「举报这道题」。</p>
    </Panel>
  </AppFrame>;
}
function CallbackPage() {
  const [message, setMessage] = useState('正在确认你的登录链接。');
  useEffect(() => {
    const fragment = new URLSearchParams(location.hash.slice(1));
    const token = fragment.get('access_token');
    const type = fragment.get('type');
    const hadError = fragment.has('error') || fragment.has('error_code') || params.has('error') || params.has('error_code');
    history.replaceState(null, '', '/auth/callback');
    if (hadError || !token || (type && !['magiclink', 'signup', 'email'].includes(type))) { setMessage('这个登录链接无效或已过期。'); return; }
    api('/api/auth/callback', { method: 'POST', body: { accessToken: token } }).then(result => location.replace(result.returnTo === '/new' ? '/new' : '/account')).catch(cause => setMessage(cause.status && cause.status < 500 ? cause.message : '暂时无法确认登录，请重新发送登录邮件。'));
  }, []);
  return <AppFrame narrow><PageTitle title={message} />{message !== '正在确认你的登录链接。' && <Button asChild className="self-start"><a href="/account"><Mail />重新发送登录邮件</a></Button>}</AppFrame>;
}
function NotFoundPage() {
  return <AppFrame narrow><PageTitle title="这个分享链接已经失效了。" /><Button asChild className="self-start"><a href="/"><ArrowLeft />回首页</a></Button></AppFrame>;
}
function App() {
  useAccountEntry();
  useEffect(() => { document.querySelector('#app')?.setAttribute('aria-busy', 'false'); }, []);
  const callback = (route === 'auth' && routeId === 'callback') || (!route && fragment.has('access_token'));
  if (route === 'new') return <CreatePage />;
  if (route === 'p' || manager) return <PollPage />;
  if (route === 'account') return <AccountPage />;
  if (route === 'privacy') return <PrivacyPage />;
  if (route === 'ops') return <OperationsPage />;
  if (route === 's') return <NotFoundPage />;
  if (callback) return <CallbackPage />;
  return <HomePage />;
}

createRoot(document.querySelector('#app')).render(<App />);
