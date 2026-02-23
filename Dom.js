const totalElement = document.querySelector('.total');
const products = document.querySelectorAll('.list-products > .card-body');

function updateTotal() {
    let total = 0;
    products.forEach(product => {
        const unitPrice = parseFloat(product.querySelector('.unit-price').textContent.replace('$', '').trim());
        const quantity = parseInt(product.querySelector('.quantity').textContent.trim());
        if (!isNaN(unitPrice) && !isNaN(quantity)) {
            total += unitPrice * quantity;
        }
    });
    totalElement.textContent = `${total} $`;
}

products.forEach(product => {
    const plusBtn = product.querySelector('.fa-plus-circle');
    const minusBtn = product.querySelector('.fa-minus-circle');
    const deleteBtn = product.querySelector('.fa-trash-alt');
    const heartBtn = product.querySelector('.fa-heart');
    const quantityElement = product.querySelector('.quantity');

console.log(plusBtn, minusBtn, deleteBtn, heartBtn, quantityElement);
    plusBtn.addEventListener('click', () => {
        quantityElement.textContent = parseInt(quantityElement.textContent) + 1;
        updateTotal();
    });

    minusBtn.addEventListener('click', () => {
        const currentQty = parseInt(quantityElement.textContent);
        if (currentQty > 0) {
            quantityElement.textContent = currentQty - 1;
            updateTotal();
        }
    });

    deleteBtn.addEventListener('click', () => {
        product.closest('.card-body').remove();
        updateTotal();
    });

    heartBtn.addEventListener('click', () => {
        heartBtn.classList.toggle('liked');
    });
});