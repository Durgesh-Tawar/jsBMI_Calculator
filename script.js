const form = document.querySelector("form");

form.addEventListener('submit', (sm)=> {
   sm.preventDefault();
   const height = parseInt(document.querySelector("#height").value);
   const weight = parseInt(document.querySelector("#weight").value);
   const results = document.querySelector("#results");

   if( height =="" || height < 0 || isNaN(height) ){
     results.innerHTML = `Please give a valid height ${ height}`;
   } else  if( weight =="" || weight < 0 || isNaN(weight) ){
     results.innerHTML = `Please give a valid height ${ weight}`;
   }else{
    const bmi = (weight/((height*height)/10000)).toFixed(2);
    results.innerHTML=`${bmi}`
    if(bmi<18.6){
        results.innerHTML=`<span style="color:red;">Your Weight is Under Weight ${bmi} </span>`;
    
    } else if(bmi >= 18.6 && bmi <=24.9){
       results.innerHTML=`<span style="color:green;">Your Weight in Normal Range ${bmi} </span>`;
     
    } else  if(bmi>=24.9){
       results.innerHTML=`<span style="color:orange;">Your Weight is Over Weight ${bmi} </span>`;
    }

   }

});