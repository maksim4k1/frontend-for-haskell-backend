import type {FC} from "react";
import logo from "/logo.png"

export const Header : FC = () => {
  return <header>
    <a href="/">
      <span>CS</span>
      <img src={logo} />
      <span>GO</span>
    </a>
  </header>
}