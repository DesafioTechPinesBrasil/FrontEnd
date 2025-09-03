import React, { useEffect, useState } from 'react'
import { GlobalStyle, Container, Card, Title, Button } from '../styles'
import { login, logout, listSuggestions, approve, reject } from '../api'

export default function Admin() {
  const [auth, setAuth] = useState(false)
  const [creds, setCreds] = useState({ email: '', password: '' })
  const [list, setList] = useState({ data: [], meta: { current_page: 1 }})
  const [error, setError] = useState('')

  const doLogin = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await login(creds)
      setAuth(true)
      setList(await listSuggestions())
    } catch (e) {
      setError(e.message)
    }
  }

  const doApprove = async (id) => { await approve(id); setList(await listSuggestions(list.meta.current_page)); }
  const doReject  = async (id) => { await reject(id);  setList(await listSuggestions(list.meta.current_page)); }

  return (
    <>
      <GlobalStyle />
      <Container>
        <Title>Admin</Title>
        {error && <Card><b>Erro:</b> {error}</Card>}

        {!auth ? (
          <Card>
            <form onSubmit={doLogin} style={{ display:'grid', gap: 8 }}>
              <input placeholder="Email" value={creds.email} onChange={e=>setCreds({...creds, email:e.target.value})} />
              <input placeholder="Senha" type="password" value={creds.password} onChange={e=>setCreds({...creds, password:e.target.value})} />
              <Button>Entrar</Button>
            </form>
          </Card>
        ) : (
          <Card>
            <h3>Sugestões</h3>
            <ul>
              {list.data.map(s => (
                <li key={s.id}>
                  {s.title} — <a href={s.youtube_url} target="_blank" rel="noreferrer">link</a>
                  <div style={{ display:'inline-flex', gap: 6, marginLeft: 10 }}>
                    <Button onClick={() => doApprove(s.id)}>Aprovar</Button>
                    <Button onClick={() => doReject(s.id)}>Reprovar</Button>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </Container>
    </>
  )
}
