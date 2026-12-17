import { useEffect, useState } from 'react'

const API = import.meta.env.VITE_API_URL || ''
export default function App() {
  const [token,setToken] = useState(localStorage.getItem('taskflow_token') || '')
  const [user,setUser] = useState(localStorage.getItem('taskflow_user') || '')
  const [mode,setMode] = useState('login')
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [name,setName] = useState('')
  const [tasks,setTasks] = useState([])
  const [title,setTitle] = useState('')
  const [description,setDescription] = useState('')
  const [status,setStatus] = useState('TODO')
  const [error,setError] = useState('')
  const [busy,setBusy] = useState(false)

  async function request(path, options={}) {
    const res = await fetch(`${API}${path}`, { ...options, headers: {
      'Content-Type':'application/json', ...(token ? {Authorization:`Bearer ${token}`} : {}), ...(options.headers||{})
    }})
    if (!res.ok) { const body = await res.json().catch(()=>({})); throw new Error(body.message || body.error || `Request failed (${res.status})`) }
    if (res.status === 204) return null
    return res.json()
  }
  async function loadTasks(){ try { setTasks(await request('/api/tasks')) } catch(e){ setError(e.message) } }
  useEffect(()=>{ if(token) loadTasks() },[token])

  async function authenticate(e) {
    e.preventDefault(); setBusy(true); setError('')
    try {
      const path = mode === 'login' ? '/api/auth/login' : '/api/auth/register'
      const payload = mode === 'login' ? {email,password} : {name,email,password}
      const data = await request(path,{method:'POST',body:JSON.stringify(payload)})
      localStorage.setItem('taskflow_token',data.token); localStorage.setItem('taskflow_user',data.name)
      setToken(data.token); setUser(data.name); setPassword('')
    } catch(e){setError(e.message)} finally{setBusy(false)}
  }
  function logout(){localStorage.removeItem('taskflow_token');localStorage.removeItem('taskflow_user');setToken('');setUser('');setTasks([])}
  async function addTask(e){
    e.preventDefault(); if(!title.trim())return
    try { await request('/api/tasks',{method:'POST',body:JSON.stringify({title,description,status})});setTitle('');setDescription('');setStatus('TODO');loadTasks() }
    catch(e){setError(e.message)}
  }
  async function updateTask(task,nextStatus){
    try { await request(`/api/tasks/${task.id}`,{method:'PUT',body:JSON.stringify({...task,status:nextStatus})});loadTasks() }
    catch(e){setError(e.message)}
  }
  async function deleteTask(id){
    try { await request(`/api/tasks/${id}`,{method:'DELETE'});loadTasks() }
    catch(e){setError(e.message)}
  }

  if(!token) return <main className="auth-wrap"><section className="auth-card"><div className="brand">TF<span>.</span></div><p className="eyebrow">WORKSPACE MANAGEMENT</p><h1>{mode==='login'?'Welcome back':'Create your account'}</h1><p className="muted">Plan clearly. Execute confidently.</p>
    <form onSubmit={authenticate}>{mode==='register'&&<label>Full name<input value={name} onChange={e=>setName(e.target.value)} required minLength="2"/></label>}<label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} minLength="8" required/></label><button disabled={busy}>{busy?'Please wait…':mode==='login'?'Sign in':'Create account'}</button></form>
    {error&&<p className="error">{error}</p>}<p className="switch">{mode==='login'?'New to TaskFlow?':'Already registered?'} <button className="link" onClick={()=>{setMode(mode==='login'?'register':'login');setError('')}}>{mode==='login'?'Create account':'Sign in'}</button></p>
  </section></main>

  return <main className="app-shell"><aside className="sidebar"><div className="brand">TF<span>.</span></div><p className="eyebrow">WORKSPACE</p><div className="nav active">▦ &nbsp; My tasks</div><div className="side-bottom"><div className="avatar">{user.slice(0,1).toUpperCase()}</div><div className="user-meta"><b>{user}</b><small>Workspace member</small></div><button className="ghost" onClick={logout}>↗</button></div></aside>
    <section className="content"><header><div><p className="eyebrow">OVERVIEW / TASKS</p><h1>My workspace</h1><p className="muted">A focused place to move work forward.</p></div><div className="date-chip">● &nbsp; Personal workspace</div></header>
      {error&&<div className="error-banner">{error}<button className="ghost" onClick={()=>setError('')}>×</button></div>}
      <div className="stats"><div className="stat"><span>Total tasks</span><b>{tasks.length}</b></div><div className="stat"><span>In progress</span><b>{tasks.filter(t=>t.status==='IN_PROGRESS').length}</b></div><div className="stat"><span>Completed</span><b>{tasks.filter(t=>t.status==='DONE').length}</b></div></div>
      <section className="panel"><div className="panel-head"><div><p className="eyebrow">QUICK CAPTURE</p><h2>Create a task</h2></div></div><form className="task-form" onSubmit={addTask}><input placeholder="What needs to get done?" value={title} onChange={e=>setTitle(e.target.value)} required/><input placeholder="Short description (optional)" value={description} onChange={e=>setDescription(e.target.value)}/><select value={status} onChange={e=>setStatus(e.target.value)}><option value="TODO">To do</option><option value="IN_PROGRESS">In progress</option><option value="DONE">Done</option></select><button>Add task +</button></form></section>
      <section className="panel"><div className="panel-head"><div><p className="eyebrow">YOUR WORK</p><h2>Task list <span className="count">{tasks.length}</span></h2></div><button className="ghost" onClick={loadTasks}>↻ Refresh</button></div>
      {tasks.length===0?<div className="empty">No tasks yet. Add your first task above.</div>:<div className="task-list">{tasks.map(t=><article className="task" key={t.id}><div className="task-main"><b>{t.title}</b><p>{t.description||'No description'}</p><small>Created {new Date(t.createdAt).toLocaleDateString()}</small></div><select value={t.status} onChange={e=>updateTask(t,e.target.value)}><option value="TODO">To do</option><option value="IN_PROGRESS">In progress</option><option value="DONE">Done</option></select><button className="delete" onClick={()=>deleteTask(t.id)}>Delete</button></article>)}</div>}</section>
      <footer>TaskFlow · Built for focused teams</footer>
    </section>
  </main>
}
