import { useState } from 'react'
import './App.css'

function App() {

  const [message, setMessage] = useState('Default message')
  const [file, setFile] = useState<File | null>(null);

  async function changeMessage() {
    fetch('/api/hello')
    .then(res => res.json())
    .then(data => setMessage(data.message))
    .catch(err => {console.error(err)})
  };

  const fileUpload = (e : any) => {
    setFile(e.target.files?.[0])
  };

  async function fileReading() {

    if (!file) {
      setMessage("Arquivo inválido ou inexistente");
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    fetch('/api/file', {
      method : "POST",
      body: formData
    })
    .then(res => res.json())
    .then(data => {
      setMessage(data.message)
    })
    .catch(err => {console.error(err)})
  }

  return (
    <>
      <p>{message}</p>
      <button onClick={changeMessage}>Change Message</button>

      <input type="file" onChange={fileUpload}></input>
    </>
  )
}

export default App
