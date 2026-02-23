var menuItem = document.querySelectorAll('.item-menu');

function selectLink(){
    menuItem.forEach((item)=>
        item.classList.remove('ativo')

    )
    this.classList.add('ativo')
}

menuItem.forEach((item)=>
    item.addEventListener('click',selectLink)

)

var btnExpan = document.querySelector('#expan')
var menuSide = document.querySelector('.menu-lateral')

btnExpan.addEventListener('click',function(){
    menuSide.classList.toggle('expandir')
})