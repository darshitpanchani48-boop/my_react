import './Header.css'

export function Header({head ,children}) {
  return (
    <>
    <div className='header'>{head.email}</div>
    <div>{head.phone}</div>
    {children}</>
  )
}
