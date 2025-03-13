import './navbar.scss'

const Navbar = () => {
  return (
    <div className='navbar'>
      <div className='logo'>
        <img src="/HCMCUT.svg" alt="" />
        <span>BKAM</span>
      </div>
      <div className='icons'>
        <img src="/settings.svg" alt="" />
        {/* <div className='notification'>
          <img src="/notifications.svg" alt="" />
        </div> */}
        <img src="/notifications.svg" alt="" />
        <div className='user'>
          <img src="/vite.svg" alt="" />
          <div className='userNameAndRole'>
            <span>Nguyen</span>
            <span>Administrator</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
