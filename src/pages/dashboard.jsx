import Leftr from "../dashboard-comp/left-siderbar";
import Reftr from "../dashboard-comp/Right-s";
function Dashboard(){


    return (
        <>
        <div className="h-full w-full flex ">
         <Leftr className=""/>
         <Reftr className="float-right w-2/3 m-10"></Reftr>
        </div>
        
        
        
        </>
    );
}

export default Dashboard;