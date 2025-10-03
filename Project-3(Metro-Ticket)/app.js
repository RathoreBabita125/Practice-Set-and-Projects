let valueOnDiscount;
let totalValueOnDiscount;

function submitHandler(){

    const person=document.querySelector('#personInput').value
    const age=document.querySelector('#ageInput').value
    const discount=document.querySelector('#discount')
    const totalDiscount=document.querySelector('#totalDiscount')
    
    if(person==='Female' || person==='female' || person==='Woman' || person==='woman'){         
        if(age>=65){
            valueOnDiscount='50% & 30% Off'    
            totalValueOnDiscount='80% Off'    
        }
        else if(age < 8 && age >=5){
            valueOnDiscount=`50% on Half tikcet`
            totalValueOnDiscount='Approx 75% Off'
        }
        else if(age< 5){
            valueOnDiscount=`Kids are free`
            totalValueOnDiscount='100% Off'
        }
        else{
            valueOnDiscount='50% discount'
            totalValueOnDiscount='50% Off'
        }       
    
    }

    else if(person==='kids' || person==='Kids'){
        if(age<=5){
            valueOnDiscount=`Kids are free`
            totalValueOnDiscount='100% Off'
        }
        else if(age>5 && age <=8){
            valueOnDiscount=`50% on Half ticket`
            totalValueOnDiscount='50% Off'
        }
        else{
            valueOnDiscount=`100% on ticket`
            totalValueOnDiscount='0% Off'
        }
    }

    else{
        if(age>=65){
            valueOnDiscount=`30% on ticket`
            totalValueOnDiscount='30% Off'
        }
        else{
            valueOnDiscount=`100% on ticket`
            totalValueOnDiscount='0% Off'
        }
    }
    discount.innerText=valueOnDiscount;
    totalDiscount.innerText=totalValueOnDiscount;


}


