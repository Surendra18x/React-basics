// const heading = React.createElement("h1", {} , "this is react application")


const parent = React.createElement("div" , {id:"parent"} , React.createElement("div" , {id:"child"} , [React.createElement("h1" , {id:"h1 tag",style:{color:"red"}} ,"this is h1 tag") , React.createElement("h2" , {} ,"this is h2 tag")] ) )
    
const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(parent)