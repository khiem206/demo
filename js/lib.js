const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        alert("Đã thêm sản phẩm vào giỏ hàng!");
    });
});