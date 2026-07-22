function Todo ({task, description , togglePopup}){
    function deleteHandler(){
        console.log("delete" , task )
    }
    console.log(task)
    return(
        <div class="todo-item">
            <h2>{task}</h2>
            <p>{ description }</p>
            <button onClick= {() => 
                togglePopup()
            }> Delete </button>
    
        </div> 
    )
}

export default Todo;