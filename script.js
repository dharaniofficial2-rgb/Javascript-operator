// section 1 - Basic Arithmetic//

console.log(5+8); //Addition//
console.log(5-3);//subtraction/
console.log(2*3);//multiplication//
console.log(25/4);//divison//
console.log(100%30);
console.log(7**2);
console.log(2**5);
let num=50;
let result=num/5;
console.log(result);
console.log(45%6);
console.log(0.5*8);
console.log(200-75);
console.log(10+20+30);
console.log(9%2);

//section 2 - Increment / Decrement//

let a=5
console.log(a++);
console.log(a);

let a1=5
console.log(++a1);
console.log(a1);

let a2=10
let b1=a2++
console.log(a2,b1);

let a3=10;
let b2=++a3
console.log(a3,b2);

let a4=1
let b3=a4++ + a4++
console.log(a4,b3);

let a5=1 
let b4=++a5 + ++a5
console.log(a5,b4);

let a6=3
a6=a6++
console.log(a6);

let a7=3
a7=++a7
console.log(a7);

let x=5
let y=--x
console.log(x,y);

let x1=5
let y1=x1--
console.log(x1,y1);

let p=2
let q=p++ + ++p + p++
console.log(p,q);

let p1=4
let q1=--p1 + p1-- + --p1 
console.log(p1,q1);

let r=1
let s=++r + r++ + ++r
console.log(r,s);

let r1=5
let s1=r1++ + r1++ + r1++
console.log(r1,s1);

let r2=10
r2 += r2++
console.log(r2);

//section 3 - Assignment Operator//

let c=10
c += 5 
console.log(c);

let d=20
d -= 8
console.log(d);

let e=7
e *=3
console.log(e);

let f=40 
f /=5
console.log(f);

let g=25 
g %= 4
console.log(g);

let h=5 
h += 3
h *= 2
console.log(h);

let i=10
i-=2
i/=4
console.log(i);

let j=8
j%=3
console.log(j);

let k=6
k+=k
console.log(k);

let l=2
l *= l+=3
console.log(l);

//section 4 Comparison//

console.log(5=="5");
console.log(5==="5");
console.log(0==false);
console.log(0===false);
console.log(null==undefined);
console.log(null===undefined);
console.log("10">5);
console.log("2">"10");
console.log(true==1);
console.log(true===1);

//section 5 - Logical Operators//
console.log(true&&false);
console.log(true||false);
console.log(false||false);
console.log(!true);
console.log(!(5>2));
console.log((5>3)&&(10>5));
console.log((5>3)&&(10<5));
console.log((5<3)||(10<5));
console.log((5<3)||(10>5));
console.log((5<2 && 3>1)||(10<2));

//section 6 - Ternary//

let age=20
if (age>=18){
    console.log("Adult");
}else{
    console.log("Minor");
}

let marks=60
if (marks>=50){
    console.log("Pass");
}else{
    console.log("Fail");
}

let number=0
if (number%2==0){
    console.log("Even")
}else{
    console.log("Odd")
}

let mark=85
let grade1=marks>=90?"A":"B"
           marks>=70?"C":"D"
           marks>=50?"E":"F"
console.log(grade1) ; 

let number1=-1;
let result1= (number1>0)? "Positive":"Negative";
console.log(result1);

//section 7- string &Concatenation//
let name1="Hello"
let name2="World"
console.log(name1+" "+name2);

let name3="Gangireddy"
let name4="Dharani"
console.log(name3+" "
          + name4);

let name5="Gangireddy"
let name6="Dharani" 
console.log(`${name5} ${name6}`); 
console.log(("10"+5)); 
console.log((5+"10")); 

//section 8-Implicit type Conversion//
console.log(typeof("5"+2));
console.log(typeof("5"-2));
console.log(typeof("5"*2));
console.log(typeof(true+1));
console.log(typeof(true+"1"));

//section 9-Explicit Conversion//
console.log(Number("123"));
console.log(Number("abc"));
console.log(Number(true));
console.log(Boolean(""));
console.log(Boolean("hello"));




 










