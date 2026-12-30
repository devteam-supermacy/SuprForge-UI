/** Runs before the first paint, from the root layout: a side menu that was left wide is wide at once. */
export const SIDE_NAV_KEY = "suprforge-ui.side-nav"

export const SIDE_NAV_BOOT = `try{if(localStorage.getItem("${SIDE_NAV_KEY}")==="open")document.documentElement.dataset.sideNav="open"}catch{}`
