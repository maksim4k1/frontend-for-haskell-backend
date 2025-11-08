import { createRoot } from 'react-dom/client'
import './index.scss'
import {RouterProvider} from "react-router/dom";
import {router} from "./data/router.ts";
import {Header} from "./components";

createRoot(document.getElementById('root')!).render(
  <>
    <Header/>
    <main>
      <RouterProvider router={router}/>
    </main>
  </>,
)
