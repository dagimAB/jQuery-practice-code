//selecting elements using jquery library

//using ID
// let myApple = $("#appleId");
// console.log(myApple);

//using class name
// let myApple = $(".red"); 
// console.log(myApple);

//using tag name
// let myApple = $("h1");
// console.log(myApple);

// // // //selecting by filtering


//using first()

// let myExampleSelector = $("h1").first();
// console.log(myExampleSelector);
// myExampleSelector.css("background-color", "blue");

//using last()

// let myExampleSelector = $("h1").last();
// console.log(myExampleSelector);
// myExampleSelector.css("background-color", "blue");

// //using even()

// let myExampleSelector = $("h1").even();
// console.log(myExampleSelector);
// myExampleSelector.css("background-color", "blue");


//using even()

// let myExampleSelector = $("h1").odd();
// console.log(myExampleSelector);
// myExampleSelector.css("background-color", "blue");

// // // using nth-child()

// let myExampleSelector = $("div h1:nth-child(6)");
// console.log(myExampleSelector);
// myExampleSelector.css("background-color","green");

// using has(selector)

// let myExampleSelector = $("div").has(".apple-class");
// console.log(myExampleSelector);
// myExampleSelector.css("background-color","green");

// // //  // using :contains()

// let myExampleSelector = $("div:contains(Reset)");
// console.log(myExampleSelector);
// myExampleSelector.css("background-color","green");


// // // // using :empty()

// let myExampleSelector = $("div.companies-wrapper").empty();
// console.log(myExampleSelector);
// myExampleSelector.css("background-color","green");

// //  //  using :hide()

// let myExampleSelector = $("#teslaId").hide();
// // console.log(myExampleSelector);
// // myExampleSelector.css("background-color","green");

// // // // using :visible

// $("div h1:visible").css("background-color","green");
// console.log(myExampleSelector);

// // // // using show()

// $("#teslaId").show();


// // updating or altering html elements and contents

// using html()

// console.log($("#companiesId").html("<h1>Hi Dagi this is the newly created h1 tag"));

// // using text()
// console.log( $("#companiesId").text("Hi Dagi this is the newly created h1 tag")
// );

// // // using prepend()
// $(".companies-wrapper").prepend("<h1 class=green>prepended element");

// // // using append()
// $(".companies-wrapper").append("<h1 class=blue>appended element");

// // // using before() and after()

// $("#teslaId").before("<h1 class=blue> added element using before method");
// $("#microsoftId").after("<h1 class=blue> added element using after method");

// $("h1").css("background-color","lightblue");




///// // ///  Altering or updating HTML Attributes

// // using addClass() and removeClass()

// $("#microsoftId").addClass("blue lightblue");
// $("#microsoftId").removeClass("red");

// // // using attr() and removeAttr()

// $("#teslaId").attr("class","lightblue");
// $("#teslaId").removeAttr("class"); //or
// $("#teslaId").attr("class",""); // to remove any attribute

// // // using css()

// $("#companiesId").css({
//   "background-color":"green",
//   "border":"10px solid blue"
// });

// // // using val()(form value)

// console.log($("input").first().val());

// // // using isNumeric()

// console.log($.isNumeric("hi4"));
// console.log($.isNumeric("4"));

// // // Jquery selecting using Traversing method()

// using parent() and parents()

// $("#teslaId").parent().css({
//     backgroundColor:"blue",
//     border: "5px solid green"
// });
// $("#teslaId").parents().css({
//     backgroundColor:"blue",
//     border: "5px solid green"
// });

// // // using children()
// $("#companiesId").children().css("background-color" ,"green");

// // // using find()

// $("#companiesId").find("#teslaId").css("background-color","green");

// // // using sibling()

// $("#appleId").siblings().css("background-color","green");

// // // using next() and nextAll()

// $("#teslaId").next().css("background-color", "green");
// $("#teslaId").nextAll().css("background-color", "green");

// // // using prev() and prevAll()

// $("#teslaId").prev().css("background-color", "green");
// $("#teslaId").prevAll().css("background-color", "green");



// // // // // EVENT HANDLING USING JQUERY// // //

// // // 1, Commonly used jQuery event handling method

// $("#clickMe1Id").click(function(){
//     $("#clickMe1Id").hide();
//     $("#clickMe2Id").show();
// });
// $("#clickMe2Id").click(function(){
//     $("#clickMe2Id").hide();
//     $("#clickMe1Id").show();
// });

// $("#clickMe1Id").dblclick(function(){
//     $("#clickMe1Id").hide();
//     $("#clickMe2Id").show();
// });
// $("#clickMe2Id").dblclick(function(){
//     $("#clickMe2Id").hide();
//     $("#clickMe1Id").show();
// });

// // // 2, The on() method

// $("#clickMe1Id").on("click",function(){
//     $("#clickMe1Id").hide();
//     $("#clickMe2Id").show();
// });
// $("#clickMe2Id").on("click", function () {
//   $("#clickMe2Id").hide();
//   $("#clickMe1Id").show();
// });


// /// // applying on form submission


// let checkValidity = function(e){
//   e.preventDefault();

//   let firstName = $("input[name='first name']").val();
//   let lastName = $("input[name='last name']").val();
// //   console.log(firstName);
// //   console.log(lastName);


// ////////to display the value 
// // if(firstName.length === 0 || lastName.length === 0){
// //     $("#formId").prepend("<h4 class=red>Both are required, please fill them out!!! ");
// // }else{
// //     $("input").css("background-color", "lightgreen");
// //     $("h4[class=red]").hide();
// //     $("#formId").prepend(
// //       `<h4 class=lightblue> ${firstName} ${lastName} </h4>`
// //     );
// // }


// //////////for calculator
//   $("h4[class=lightblue]").hide();
//   $("h4[class=red]").hide();

// if (
//   ($.isNumeric(firstName) && $.isNumeric(lastName) )) {
//   $("#formId").prepend(
//     `<h4 class=lightblue>  ${parseInt(firstName) + parseInt(lastName)}`
//   );
//   $("h4[class=red]").hide();
// } else {
//   // $("input").css("background-color", "lightgreen");
//   // $("h4[class=red]").hide();
//   $("#formId").prepend(`<h4 class=red> please enter number only!! </h4>`);
// }

// };

// $("#formId").on("submit", checkValidity);



/// //// //// Effect and Animation /// // // // // ///

// // // using toggle()
// $("#companiesListId").on("click",function(){
//     $("#companiesId").toggle();

// });

 // // // using slideToggle()
// $("#companiesListId").on("click",function(){
//     $("#companiesId").slideToggle(2000);

// });

// // // using fadeToggle()
// $("#companiesListId").on("click",function(){
//     $("#companiesId").fadeToggle(5000);

// });

// // // using animate() 
// $("#companiesListId").on("click",function(){
//     $("#companiesId").animate({width: "60%",fontSize: "50px"},3000);
// });

// // // using setTimeOut() 
// $("#companiesListId").on("click",function(){
//     $("#companiesId").animate({width: "60%",fontSize: "50px"},3000);

//     setTimeout(() => {
//       $("#companiesId").animate({ width: "100%", fontSize: "20px" }, 3000);
//     }, 6000);
// });



