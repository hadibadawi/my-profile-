/*هذا القسم خاص في الناف بار اي قمنا بتطبيق  عند ماتصبح تمرير السكرول القيمة قم بتغير خصائص ناف بار */
$(window).scroll(function(){
    if($(this).scrollTop()>=200){
        $("#navbar").addClass("noTransparent");
    }else{
        $("#navbar").removeClass("noTransparent");
    }
});

/*هذا القسم خاص بدائرة الزرقاء لعنصر html,python قمنا باستخدام جكويري سيركل برقرس */
$(document).ready(function(){
    $('.circle').circleProgress({
        startAngle: -Math.PI / 2,
        fill:'#0575e6'
    }).on('circle-animation-progress',function(event,progress,stepValue){
        $(this).find('span').html(Math.round(stepValue * 100) + '%');
    });

    $(function(){
        $('#contactform').validate();
    })
    
})


