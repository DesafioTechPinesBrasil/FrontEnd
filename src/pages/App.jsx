import React, { useEffect, useState } from 'react'
import { GlobalStyle, Container, Card, Title, Button } from '../styles'
import { getTop5, getRest, suggest } from '../api'

export default function App() {
  const [top5, setTop5] = useState([])
  const [rest, setRest] = useState({ data: [], meta: { current_page: 1 } })
  const [form, setForm] = useState({ title: '', youtube_url: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    (async () => {
      try {
        setTop5(await getTop5())
        setRest(await getRest())
      } catch (e) {
        setError(e.message)
      }
    })()
  }, [])

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      await suggest(form)
      setForm({ title: '', youtube_url: '' })
      alert('Sugestão enviada!')
    } catch (e) {
      setError(e.message)
    } finally { setLoading(false) }
  }

  const go = async (page) => setRest(await getRest(page))

  return (
    <>
      <GlobalStyle />
      <Container>
        <Title>Top 5 - Tião Carreiro & Pardinho</Title>

        {error && <Card><b>Erro:</b> {error}</Card>}

        <Card>
          <h2>Mais tocadas</h2>
          <ol>
            {top5.map(t => (
              <li key={t.id}>
                <a href={t.youtube_url} target="_blank" rel="noreferrer">{t.title}</a>
              </li>
            ))}
          </ol>
        </Card>

        <Card>
          <h3>Outras músicas</h3>
          <ul>
            {rest.data.map(t => (
              <li key={t.id}>
                <a href={t.youtube_url} target="_blank" rel="noreferrer">{t.title}</a>
              </li>
            ))}
          </ul>
          <div style={{ display:'flex', gap: 8 }}>
            <Button onClick={() => go(Math.max(1, rest.meta.current_page - 1))}>Anterior</Button>
            <span>Página {rest.meta.current_page}</span>
            <Button onClick={() => go(rest.meta.current_page + 1)}>Próxima</Button>
          </div>
        </Card>

        <Card>
          <h3>Sugerir música</h3>
          <form onSubmit={submit} style={{ display:'grid', gap: 8 }}>
            <input placeholder="Título" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
            <input placeholder="URL do YouTube" value={form.youtube_url} onChange={e=>setForm({...form, youtube_url:e.target.value})} />
            <Button disabled={loading}>{loading ? 'Enviando...' : 'Enviar'}</Button>
          </form>
        </Card>
      </Container>
    </>
  )
}
