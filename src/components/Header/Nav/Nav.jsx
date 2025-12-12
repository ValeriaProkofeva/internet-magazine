import styles from './Nav.module.css'
import { Link , useNavigate } from "react-router-dom"

function Nav() {

    return (
      <>
        <div className={styles.Nav}>
            <p className={styles.NavP}>ЖЕНЩИНЫ</p>
            <p className={styles.NavP}>МУЖЧИНЫ</p>
            <Link className={styles.NavP} to="/CardsPage">КАТАЛОГ</Link>
          
        </div>
        
      </>
    )
  }
  
  export default Nav