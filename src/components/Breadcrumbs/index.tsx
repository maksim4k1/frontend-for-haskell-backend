import type {FC, ReactNode} from "react";

interface Props {
  children: ReactNode;
}

export const Breadcrumbs: FC<Props> = ({children}) => {
  return <div style={{marginBottom: "10px"}}>
    {Array.isArray(children) ? children.map((child, index) => <span key={index}>
      {index !== 0 && <span style={{padding: "0 5px"}}>/</span>}
      {child}
    </span>) : children}
  </div>
}