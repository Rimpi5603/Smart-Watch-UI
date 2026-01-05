import React from "react";

import classes from './Topbar.module.css';

const Topbar = () => {
    return (
        <header>
             <nav className={classes.Topbar}>
              <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-46WdU_hfc9Ak9JLkai50r1SoaPI-V_egdi_ZdLEzHA&s' alt='AMazon Logo'/>
                </nav>
        </header>
    )
}

export default Topbar;