document.addEventListener('DOMContentLoaded', function() {
    initShoppingCart();
});

function initShoppingCart() {
    const productCards = document.querySelectorAll('.card-body .card');
    
    productCards.forEach(card => {
        const plusBtn = card.querySelector('.fa-plus-circle');
        const minusBtn = card.querySelector('.fa-minus-circle');
        const quantitySpan = card.querySelector('.quantity');
        const trashBtn = card.querySelector('.fa-trash-alt');
        const heartBtn = card.querySelector('.fa-heart');
        const unitPriceElement = card.querySelector('.unit-price');
        
        const unitPrice = parseFloat(unitPriceElement.textContent.replace('$', ''));
        
        plusBtn.addEventListener('click', function() {
            let currentQuantity = parseInt(quantitySpan.textContent);
            quantitySpan.textContent = currentQuantity + 1;
            updateTotalPrice();
        });
        
        minusBtn.addEventListener('click', function() {
            let currentQuantity = parseInt(quantitySpan.textContent);
            if (currentQuantity > 0) {
                quantitySpan.textContent = currentQuantity - 1;
                updateTotalPrice();
            }
        });
        
        trashBtn.addEventListener('click', function() {
            const cardBodyContainer = card.closest('.card-body');
            cardBodyContainer.remove();
            updateTotalPrice();
        });
        
        heartBtn.addEventListener('click', function() {
            heartBtn.classList.toggle('liked');
        });
    });
    
    updateTotalPrice();
}

function updateTotalPrice() {
    const productCards = document.querySelectorAll('.card-body .card');
    let totalPrice = 0;
    
    productCards.forEach(card => {
        const quantity = parseInt(card.querySelector('.quantity').textContent);
        const unitPriceText = card.querySelector('.unit-price').textContent;
        const unitPrice = parseFloat(unitPriceText.replace('$', ''));
        
        totalPrice += quantity * unitPrice;
    });
    
    const totalElement = document.querySelector('.total');
    totalElement.textContent = totalPrice + ' $';
}