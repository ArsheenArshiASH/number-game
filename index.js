 var game , table;
 var start, end ;

 function play() {
   game = prompt("Start the Game you want to Play \n1) Forward Counting \n2) Backward Counting \n3) Multiplication Table \n4) Even Numbers \n5) Odd Numbers \n\n Note: Either write game name or game number");
   if(game !== null && game !== ""){
    game = game.toLowerCase();

    if(game === "1" || game === "forward counting"){
      start = +prompt("Enter the starting Number");
      end = + prompt("Enter the ending Number");
      document.getElementById("myPara").innerHTML=`Game ${game} : start from ${start} end at ${end}`;

     var result = "Forward Counting : " ;
            for(var i=start; i <= end; i++){
                result += i;
                if(i < end){
                    result += " 💎 "
                }
            }
      
            document.getElementById("para2").innerHTML =` ${result}`;

    }else if (game === "2" || game === "backward counting"){
          start = +prompt("Enter the starting Number");
          end = +prompt("Enter the ending Number");
         document.getElementById("myPara").innerHTML=`Game ${game} : start from ${start} end at ${end}`;
         var result = "Backward Counting : "
        if(end < start) {
               for(var i = start ; i >= end ; i--){
            result += i;
              if(i > end){
                    result += " 💎 "
                }
         }
        }else{
         result += "Starting number can not be less than Ending number for backward counting."
        }
         document.getElementById("para2").innerHTML =` ${result}`;
    }else if (game === "3" || game === "multiplication table") {
      table = +prompt("Enter the number for multiplication table e.g (table of 5)");
      start = +prompt("Enter the starting number of table e.g (1)");
      end = +prompt("Enter the ending number for your table e.g (10)");
      document.getElementById("myPara").innerHTML=`Game ${game} : start from ${start} end at ${end}`;
      var result = "Multiplication Table : <br />"
      for(var i = start ; i <= end ; i++) {
        result += `${table} x ${i}  = ${table*i} <br />`
      }
       document.getElementById("para2").innerHTML =` ${result}`;
    }else if (game === "4" || game === "even numbers") {
      start = +prompt("Enter the starting Number");
      end = +prompt("Enter the ending Number");
      document.getElementById("myPara").innerHTML=`Game ${game} : start from ${start} end at ${end}`;
      var result = "Even Numbers : "
      for(var i = start ; i <= end ; i++) {
        if(i % 2 === 0) {
          result += i;
            if(i < end){
          result += " 💎 "
        }
        }
      
      }
       document.getElementById("para2").innerHTML =` ${result}`;
    }else if(game === "5" || game === "odd numbers") {
      start = +prompt("Enter the starting Number");
      end = +prompt("Enter the ending Number");
      document.getElementById("myPara").innerHTML=`Game ${game} : start from ${start} end at ${end}`;
      var result = "Odd Numbers : "
      for(var i = start ; i <= end ; i++) {
        if(i % 2 !== 0) {
          result += i ;
          if(i < end) {
            result += " 💎 "
          }
        }
      }
       document.getElementById("para2").innerHTML =` ${result}`;
    }else{
        alert("please choose right game number or game name");
        document.getElementById("myPara").innerHTML=`Game 1) Forward Counting 2) Backward Counting 3) Multiplication Table 4) Even Numbers 5) Odd Numbers <br /> Please Choose only from above Games `;
        document.getElementById("para2").innerHTML= "Try From Above Game"
    }
    
   }else {
    alert("Please mention the game you want to play?")
   }
}

