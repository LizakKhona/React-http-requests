import { ThreeDots } from "react-loader-spinner";

export const Loader = () => {
  return (
    <ThreeDots
      height="80"
      width="80"
      color="orange"
      ariaLabel="audio-loading"
      wrapperStyle={{justifyContent: "center"}}
      wrapperClass="wrapper-class"
      visible={true}
    />
  );
}
