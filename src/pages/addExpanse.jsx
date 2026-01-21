import AddCom from "../dashboard-comp/addexpanse-com";
import Leftr from "../dashboard-comp/left-siderbar";

export default function AddExpanse(){



    return ( 
         <>
             <div className="h-full w-full flex ">
                  <Leftr className=""/>
                  <AddCom />
                  {/* <Reftr className="float-right w-2/3 m-10"></Reftr> */}
                 </div>
        
        
        </>
    );
}