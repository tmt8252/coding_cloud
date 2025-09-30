import { useEffect, useState } from "react";
import MyPropsComponent from "./MyPropsComponent";
import Data from "./Data";

export default function MyUseEffect() {
  // const [reload, setReload] = useState(false);

  // const myFunction = () => {
  //   return "Hello World!";
  // };

  // useEffect(() => {
  //   console.log(myFunction());
  // }, [reload]);

  // const [data, setData] = useState();



  //   setData([
  //     ...objData.earbud,
  //     ...objData.tshirt,
  //     ...objData.shoes,
  //     ...objData.tshirtWomen,
  //   ]);
  // };

  // useEffect(() => {
  //   fetchRowData();
  // }, []);

  return (
    <>
      {/* <div>
        {data?.map((val, i) => (
          <div key={i}>
            <MyPropsComponent myValue={{ title: val.title, img: val.img1 }} />
          </div>
        ))}
      </div> */}

      <Data />
    </>
  );
}
