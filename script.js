// STEP 1: Create product data array
var products = [
    {
        id: 1,
        name: "Wireless Mouse (Logitech M185)",
        price: 450,
        category: "Electronics",
        image: "https://gameline.ph/cdn/shop/products/2_a7bde322-80f9-4055-965d-b12a0cf60c0d_809x700.jpg?v=1721185068"
    },
    {
        id: 2,
        name: "Mechanical Keyboard (Razer BlackWidow)",
        price: 1200,
        category: "Electronics",
        image: "https://ecommerce.datablitz.com.ph/cdn/shop/files/dsfdsfdfd_1024x.jpg?v=1704942820"
    },
    {
        id: 3,
        name: "Notebook Set (4pcs)",
        price: 250,
        category: "School Supplies",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREcwylVq-8B-wcNXJ57LOfMLCMHzXfaBkaPw&s"
    },
    {
        id: 4,
        name: "Ballpen Set (12pcs)",
        price: 120,
        category: "School Supplies",
        image: "https://down-ph.img.susercontent.com/file/ph-11134207-7qul6-lj2ell623a4med"
    },
    {
        id: 5,
        name: "USB Flash Drive 32GB",
        price: 380,
        category: "Electronics",
        image: "https://pcx.com.ph/cdn/shop/files/UD-SANDISK-32GB-CRUZER-BLADE-1.jpg?v=1701225561"
    },
    {
        id: 6,
        name: "Calculator",
        price: 550,
        category: "School Supplies",
        image: "https://smstationery.com.ph/cdn/shop/products/10014403CasioDesktopCalculator12digitsMX120B.png?v=1647495476"
    },
    {
        id: 7,
        name: "Desk Lamp",
        price: 680,
        category: "Electronics",
        image: "https://static.wikia.nocookie.net/pixar/images/3/38/LuxoJr_Lamp.jpg/revision/latest?cb=20230730202656"
    },
    {
        id: 8,
        name: "Pencil Case",
        price: 150,
        category: "School Supplies",
        image: "https://img.lazcdn.com/g/p/a56380e95a55694234594374e75ec5b0.jpg_720x720q80.jpg"
    }
];

// STEP 2: Create empty cart array
var cart = [];

// STEP 3: When page loads, show products
window.onload = function() {
    showProducts();
    updateCart();
};

// STEP 4: Function to display all products
function showProducts() {
    var productList = document.getElementById('productList');
    productList.innerHTML = '';
    
    // Loop through all products
    for (var i = 0; i < products.length; i++) {
        var product = products[i];
        
        // Create HTML for each product
        var productHTML = '<div class="col-md-6 col-lg-4">';
        productHTML += '<div class="product-card">';
        productHTML += '<img src="' + product.image + '" alt="' + product.name + '">';
        productHTML += '<h6>' + product.name + '</h6>';
        productHTML += '<span class="badge bg-secondary category-badge">' + product.category + '</span><br><br>';
        productHTML += '<div class="product-price">₱' + product.price.toFixed(2) + '</div><br>';
        productHTML += '<button class="btn btn-primary btn-sm w-100" onclick="addToCart(' + product.id + ')">Add to Cart</button>';
        productHTML += '</div>';
        productHTML += '</div>';
        
        productList.innerHTML += productHTML;
    }
}

// STEP 5: Function to add product to cart
function addToCart(productId) {
    // Find the product
    var product = null;
    for (var i = 0; i < products.length; i++) {
        if (products[i].id === productId) {
            product = products[i];
            break;
        }
    }
    
    if (product === null) {
        return;
    }
    
    // Check if product already in cart
    var found = false;
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === productId) {
            // Product already in cart, increase quantity
            cart[i].qty = cart[i].qty + 1;
            found = true;
            break;
        }
    }
    
    // If not found, add new item to cart
    if (!found) {
        var cartItem = {
            id: product.id,
            name: product.name,
            price: product.price,
            category: product.category,
            qty: 1
        };
        cart.push(cartItem);
    }
    
    // Update the cart display
    updateCart();
}

// STEP 6: Function to update cart display
function updateCart() {
    var cartTableBody = document.getElementById('cartTableBody');
    cartTableBody.innerHTML = '';
    
    // Check if cart is empty
    if (cart.length === 0) {
        cartTableBody.innerHTML = '<tr><td colspan="5" class="text-center">Cart is empty</td></tr>';
    } else {
        // Loop through cart items
        for (var i = 0; i < cart.length; i++) {
            var item = cart[i];
            var lineTotal = item.price * item.qty;
            
            var row = '<tr>';
            row += '<td>' + item.name + '</td>';
            row += '<td>₱' + item.price.toFixed(2) + '</td>';
            row += '<td>';
            row += '<button class="btn btn-sm btn-outline-secondary qty-btn" onclick="decreaseQty(' + item.id + ')">-</button> ';
            row += '<input type="number" class="form-control form-control-sm d-inline qty-input" value="' + item.qty + '" onchange="changeQty(' + item.id + ', this.value)" min="1" max="99"> ';
            row += '<button class="btn btn-sm btn-outline-secondary qty-btn" onclick="increaseQty(' + item.id + ')">+</button>';
            row += '</td>';
            row += '<td>₱' + lineTotal.toFixed(2) + '</td>';
            row += '<td><button class="btn btn-sm btn-danger" onclick="removeFromCart(' + item.id + ')">Remove</button></td>';
            row += '</tr>';
            
            cartTableBody.innerHTML += row;
        }
    }
    
    // Calculate totals
    calculateTotals();
}

// STEP 7: Function to increase quantity
function increaseQty(productId) {
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === productId) {
            if (cart[i].qty < 99) {
                cart[i].qty = cart[i].qty + 1;
            }
            break;
        }
    }
    updateCart();
}

// STEP 8: Function to decrease quantity
function decreaseQty(productId) {
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === productId) {
            cart[i].qty = cart[i].qty - 1;
            if (cart[i].qty <= 0) {
                removeFromCart(productId);
                return;
            }
            break;
        }
    }
    updateCart();
}

// STEP 9: Function to change quantity manually
function changeQty(productId, newQty) {
    newQty = parseInt(newQty);
    
    if (isNaN(newQty) || newQty <= 0) {
        removeFromCart(productId);
        return;
    }
    
    if (newQty > 99) {
        newQty = 99;
    }
    
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === productId) {
            cart[i].qty = newQty;
            break;
        }
    }
    updateCart();
}

// STEP 10: Function to remove item from cart
function removeFromCart(productId) {
    var newCart = [];
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id !== productId) {
            newCart.push(cart[i]);
        }
    }
    cart = newCart;
    updateCart();
}

// STEP 11: Function to clear entire cart
function clearCart() {
    cart = [];
    updateCart();
}

// STEP 12: Function to calculate all totals
function calculateTotals() {
    // Calculate subtotal
    var subtotal = 0;
    for (var i = 0; i < cart.length; i++) {
        subtotal = subtotal + (cart[i].price * cart[i].qty);
    }
    
    // Calculate discount (10% if subtotal >= 1000)
    var discount = 0;
    if (subtotal >= 1000) {
        discount = subtotal * 0.10;
    }
    
    // Calculate tax (12% of subtotal minus discount)
    var taxableAmount = subtotal - discount;
    var tax = taxableAmount * 0.12;
    
    // Calculate shipping (80 if subtotal < 500, free otherwise)
    var shipping = 0;
    if (cart.length > 0) {
        if (subtotal < 500) {
            shipping = 80;
        } else {
            shipping = 0;
        }
    }
    
    // Calculate grand total
    var grandTotal = taxableAmount + tax + shipping;
    
    // Update display
    document.getElementById('subtotalDisplay').textContent = '₱' + subtotal.toFixed(2);
    document.getElementById('discountDisplay').textContent = '₱' + discount.toFixed(2);
    document.getElementById('taxDisplay').textContent = '₱' + tax.toFixed(2);
    
    if (shipping === 0 && cart.length > 0) {
        document.getElementById('shippingDisplay').textContent = 'FREE';
    } else {
        document.getElementById('shippingDisplay').textContent = '₱' + shipping.toFixed(2);
    }
    
    document.getElementById('grandTotalDisplay').textContent = '₱' + grandTotal.toFixed(2);
}

// STEP 13: Function to show/hide address field
function showAddressField() {
    var deliveryOption = document.getElementById('deliveryOption').value;
    var addressGroup = document.getElementById('addressGroup');
    
    if (deliveryOption === 'Delivery') {
        addressGroup.style.display = 'block';
        document.getElementById('address').required = true;
    } else {
        addressGroup.style.display = 'none';
        document.getElementById('address').required = false;
    }
}

// STEP 14: Handle form submission
document.addEventListener('DOMContentLoaded', function() {
    var checkoutForm = document.getElementById('checkoutForm');
    
    checkoutForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        var errorMessage = document.getElementById('errorMessage');
        errorMessage.style.display = 'none';
        
        // Check if cart is empty
        if (cart.length === 0) {
            errorMessage.textContent = 'Your cart is empty. Please add items before checking out.';
            errorMessage.style.display = 'block';
            return;
        }
        
        // Get form values
        var fullName = document.getElementById('fullName').value.trim();
        var email = document.getElementById('email').value.trim();
        var paymentMethod = document.getElementById('paymentMethod').value;
        var deliveryOption = document.getElementById('deliveryOption').value;
        var address = document.getElementById('address').value.trim();
        
        // Validate fields
        if (fullName === '') {
            errorMessage.textContent = 'Please enter your full name.';
            errorMessage.style.display = 'block';
            return;
        }
        
        if (email === '') {
            errorMessage.textContent = 'Please enter your email.';
            errorMessage.style.display = 'block';
            return;
        }
        
        if (paymentMethod === '') {
            errorMessage.textContent = 'Please select a payment method.';
            errorMessage.style.display = 'block';
            return;
        }
        
        if (deliveryOption === '') {
            errorMessage.textContent = 'Please select a delivery option.';
            errorMessage.style.display = 'block';
            return;
        }
        
        if (deliveryOption === 'Delivery' && address === '') {
            errorMessage.textContent = 'Please enter your delivery address.';
            errorMessage.style.display = 'block';
            return;
        }
        
        // All validation passed, generate receipt
        generateReceipt(fullName, email, paymentMethod, deliveryOption, address);
    });
});

// STEP 15: Function to generate receipt
function generateReceipt(fullName, email, paymentMethod, deliveryOption, address) {
    // Generate order ID
    var orderDate = new Date();
    var year = orderDate.getFullYear();
    var randomNum = Math.floor(Math.random() * 999999);
    var orderId = 'ORD-' + year + '-' + randomNum;
    
    // Get date and time
    var dateString = orderDate.toLocaleDateString();
    var timeString = orderDate.toLocaleTimeString();
    
    // Calculate totals again
    var subtotal = 0;
    for (var i = 0; i < cart.length; i++) {
        subtotal = subtotal + (cart[i].price * cart[i].qty);
    }
    
    var discount = 0;
    if (subtotal >= 1000) {
        discount = subtotal * 0.10;
    }
    
    var taxableAmount = subtotal - discount;
    var tax = taxableAmount * 0.12;
    
    var shipping = 0;
    if (subtotal < 500) {
        shipping = 80;
    }
    
    var grandTotal = taxableAmount + tax + shipping;
    
    // Build receipt HTML
    var receiptHTML = '<div class="receipt-header">';
    receiptHTML += '<h3>MINI CHECKOUT SYSTEM</h3>';
    receiptHTML += '<p>Order Receipt</p>';
    receiptHTML += '</div>';
    
    receiptHTML += '<div class="receipt-section">';
    receiptHTML += '<h6>Order Information</h6>';
    receiptHTML += '<p><strong>Order ID:</strong> ' + orderId + '</p>';
    receiptHTML += '<p><strong>Date:</strong> ' + dateString + '</p>';
    receiptHTML += '<p><strong>Time:</strong> ' + timeString + '</p>';
    receiptHTML += '</div>';
    
    receiptHTML += '<div class="receipt-section">';
    receiptHTML += '<h6>Customer Information</h6>';
    receiptHTML += '<p><strong>Name:</strong> ' + fullName + '</p>';
    receiptHTML += '<p><strong>Email:</strong> ' + email + '</p>';
    receiptHTML += '<p><strong>Payment Method:</strong> ' + paymentMethod + '</p>';
    receiptHTML += '<p><strong>Delivery Option:</strong> ' + deliveryOption + '</p>';
    if (deliveryOption === 'Delivery') {
        receiptHTML += '<p><strong>Delivery Address:</strong> ' + address + '</p>';
    }
    receiptHTML += '</div>';
    
    receiptHTML += '<div class="receipt-section">';
    receiptHTML += '<h6>Items Purchased</h6>';
    receiptHTML += '<table class="receipt-table">';
    receiptHTML += '<thead><tr><th>Item</th><th>Price</th><th>Qty</th><th>Total</th></tr></thead>';
    receiptHTML += '<tbody>';
    
    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        var lineTotal = item.price * item.qty;
        receiptHTML += '<tr>';
        receiptHTML += '<td>' + item.name + '</td>';
        receiptHTML += '<td>₱' + item.price.toFixed(2) + '</td>';
        receiptHTML += '<td>' + item.qty + '</td>';
        receiptHTML += '<td>₱' + lineTotal.toFixed(2) + '</td>';
        receiptHTML += '</tr>';
    }
    
    receiptHTML += '</tbody></table>';
    receiptHTML += '</div>';
    
    receiptHTML += '<div class="receipt-section">';
    receiptHTML += '<p><strong>Subtotal:</strong> ₱' + subtotal.toFixed(2) + '</p>';
    receiptHTML += '<p><strong>Discount:</strong> ₱' + discount.toFixed(2) + '</p>';
    receiptHTML += '<p><strong>Tax (12%):</strong> ₱' + tax.toFixed(2) + '</p>';
    
    if (shipping === 0) {
        receiptHTML += '<p><strong>Shipping:</strong> FREE</p>';
    } else {
        receiptHTML += '<p><strong>Shipping:</strong> ₱' + shipping.toFixed(2) + '</p>';
    }
    
    receiptHTML += '<hr>';
    receiptHTML += '<p class="receipt-total">GRAND TOTAL: ₱' + grandTotal.toFixed(2) + '</p>';
    receiptHTML += '</div>';
    
    receiptHTML += '<p class="text-center mt-4">Thank you for your order!</p>';
    
    // Show receipt in modal
    document.getElementById('receiptContent').innerHTML = receiptHTML;
    var receiptModal = new bootstrap.Modal(document.getElementById('receiptModal'));
    receiptModal.show();
    
    // Clear cart and reset form
    cart = [];
    updateCart();
    document.getElementById('checkoutForm').reset();
    document.getElementById('addressGroup').style.display = 'none';
}
