$(document).ready(function () {

    // Place cursor in username field
    $("#username").focus();

    // Validation functions
    function isBlank(value) {
        return value.trim() === "";
    }

    function isEmail(value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    function isZip(value) {
        return /^\d{5}$/.test(value);
    }

    // Validate on blur
    $("#name").blur(function () {
        $("#nameError").text(isBlank(this.value) ? "Required" : "");
    });

    $("#email").blur(function () {
        if (isBlank(this.value)) $("#emailError").text("Required");
        else if (!isEmail(this.value)) $("#emailError").text("Invalid email");
        else $("#emailError").text("");
    });

    $("#address").blur(function () {
        $("#addressError").text(isBlank(this.value) ? "Required" : "");
    });

    $("#city").blur(function () {
        $("#cityError").text(isBlank(this.value) ? "Required" : "");
    });

    $("#zip").blur(function () {
        if (!isZip(this.value)) $("#zipError").text("Invalid zip");
        else $("#zipError").text("");
    });

    $("#shipAddress").blur(function () {
        $("#shipAddressError").text(isBlank(this.value) ? "Required" : "");
    });

    $("#shipCity").blur(function () {
        $("#shipCityError").text(isBlank(this.value) ? "Required" : "");
    });

    $("#shipZip").blur(function () {
        if (!isZip(this.value)) $("#shipZipError").text("Invalid zip");
        else $("#shipZipError").text("");
    });

    // Copy address checkbox
    $("#copyAddress").change(function () {
        if (this.checked) {
            $("#shipAddress").val($("#address").val());
            $("#shipCity").val($("#city").val());
            $("#shipZip").val($("#zip").val());

            // Copy state selection
            $("#shipState").val($("#state").val());
        }
    });

    // Quantity calculations
    $(".qty").blur(function () {

        let subtotal = 0;

        for (let i = 1; i <= 3; i++) {
            let qty = parseInt($("#qty" + i).val());

            if (isNaN(qty)) qty = 0;

            let price = parseFloat($("#price" + i).text());
            let total = qty * price;

            $("#total" + i).text(total.toFixed(2));
            subtotal += total;
        }

        $("#subtotal").text(subtotal.toFixed(2));

        // Tax
        let state = $("#shipState").val();
        let tax = (state === "TX") ? subtotal * 0.08 : 0;
        $("#tax").text(tax.toFixed(2));

        // Shipping
        let shipping = 10; // default
        if (state === "TX") shipping = 5;
        if (state === "CA" || state === "NY") shipping = 20;

        $("#shipping").text(shipping.toFixed(2));

        // Grand total
        let grand = subtotal + tax + shipping;
        $("#grandTotal").text(grand.toFixed(2));
    });

    // Submit — revalidate all
    $("#orderForm").submit(function (e) {

        $(".qty").blur(); // recalc totals

        // Force validation
        $("#name").blur();
        $("#email").blur();
        $("#address").blur();
        $("#city").blur();
        $("#zip").blur();
        $("#shipAddress").blur();
        $("#shipCity").blur();
        $("#shipZip").blur();

        // If any error spans still have text, cancel
        if ($(".error").filter(function () { return $(this).text() !== ""; }).length > 0) {
            e.preventDefault();
            alert("Please fix errors before submitting.");
        }
    });

});
