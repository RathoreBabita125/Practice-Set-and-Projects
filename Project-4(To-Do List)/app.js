
let add_button=document.querySelector('#addButton')

function submitHandler(){

    let text_input=document.querySelector('#text-input')
    let date_input=document.querySelector('#date-input')
    let todo_container=document.querySelector('.todo_container')

    if(text_input==='' && date_input===''){
        
    }
    
    else{
        
        let textTodo=document.createElement('p')
        let currentDate=document.createElement('p')
        
        let createDeleteButton=document.createElement('Button')
        createDeleteButton.innerText="Delete"
        
        let todoList=document.createElement('div')
        todoList.className='todoList'
        
        Object.assign(createDeleteButton.style,{
            fontSize:'15px',
            backgroundColor:'red',
            height:'30px',
            marginTop:'10px'
        })
         
        textTodo.innerText=text_input.value
        currentDate.innerText=date_input.value

        todoList.appendChild(textTodo)
        todoList.appendChild(currentDate)
        todoList.appendChild(createDeleteButton)

        todo_container.appendChild(todoList)

        text_input.value=''
        date_input.value=''

    }

}