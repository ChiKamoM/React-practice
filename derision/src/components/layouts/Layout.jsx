export default function Layout(props){
      console.log(props)
      const {children} = props

      
      
      
      
      return (
            <>
                  <header>
                        <h1 className="text-gradient">Derision</h1>
                  </header>
                  <main>
                        {children}
                  </main>
                  <footer>
                        <small>Created by</small>
                        <a target="_blank" href="https://github.com/ChiKamoM">
                              <img src="https://avatars.githubusercontent.com/u/191773482?s=96&v=4" alt="pfp" />
                              <p>
                                    @ChiKamoM
                              </p>
                              <i className="fa-brands fa-github"></i>
                        </a>
                        
                  </footer>
            </>
      )
}