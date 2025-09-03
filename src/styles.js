import styled, { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  :root { color-scheme: light dark; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica, Arial, 'Apple Color Emoji', 'Segoe UI Emoji';
  }
`

export const Container = styled.div`
  max-width: 960px;
  margin: 0 auto;
  padding: 24px;
`

export const Card = styled.div`
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 10px 20px rgba(0,0,0,.08);
  background: rgba(255,255,255,.05);
  backdrop-filter: blur(6px);
  margin-bottom: 16px;
`

export const Title = styled.h1`
  margin: 0 0 16px 0;
  font-size: 28px;
`

export const Button = styled.button`
  padding: 10px 14px;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  font-weight: 600;
`
