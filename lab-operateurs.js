console.log("===== Lab JavaScript : Opérateurs =====");


var score =8;
console.log("Compétences de niveau moyen:",score>0 && score<10);


var timeRemaining = 0;
var energy =10;
console.log("Fin du jeu:",timeRemaining === 0 || energy === 0);

var a=2 ,b=5;
var teste1=a%2;
var teste2=b%2;
var result1=teste1==0;
var result2=teste2==0;
console.log("est-ce que ",a,"est un nombre pair ?",result1);
console.log("est-ce que ",b,"est un nombre pair ?",result2);
console.log("la somme de 5 et 10 est :",5+10);


var now ="Now in ";
var three=3;
var d=" D";
console.log(now+three+d);


var counter=0;
counter+=5;
counter+=3;
console.log("Counter:",counter);