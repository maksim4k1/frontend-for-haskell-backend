import type {FC} from "react";

interface Props {
  error?: string;
  isError?: boolean;
}

export const ErrorLabel: FC<Props> = ({error, isError}) => {
  return isError && <div
    style={{
      color: "#ee3636",
      marginBottom: 20,
      fontSize: 14
    }}
  >
    {error}
  </div>
}