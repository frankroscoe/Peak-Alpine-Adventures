/* ==========================================================================
   Peak Alpine Adventures — Accordion + Form Logic
   Author: Frank Roscoe
   Course: Web Development 1 — Broward College
   Description:
       Handles accordion open/close behavior and the Alpine Adventure
       Planner form summary/validation workflow.
   ========================================================================== */

$(document).ready(function () {

    /* ==========================================================================
       ACCORDION LOGIC
       ========================================================================== */

    // Cache selections for efficiency
    const allContents = $(".panel");
    const allTabs = $(".tab");

    // Open Section 1 by default
    $("#content1").show();
    $("#title1").addClass("currentTab");

    // Handle tab clicks
    $(".tab").click(function () {

        // Close all sections and remove highlight
        for (let i = 0; i < allContents.length; i++) {
            $(allTabs[i]).removeClass("currentTab");
            $(allContents[i]).slideUp(700);
        }

        // Identify which tab was clicked
        const whoClicked = $(this).data("content");

        // Toggle open/close
        if ($("#" + whoClicked).css("display") === "none") {
            $(this).addClass("currentTab");
            $("#" + whoClicked).slideDown(700);
        } else {
            $("#" + whoClicked).slideUp(700);
        }
    });



    /* ==========================================================================
       FORM HANDLER — FULL SUMMARY IN ALERT
       ========================================================================== */

    $("#alpineForm").on("submit", function (e) {

        // Let browser run HTML5 validation first
        if (!this.checkValidity()) {
            e.preventDefault();
            this.reportValidity();
            return;
        }

        e.preventDefault(); // Only prevent if valid

        // Basic fields
        const name = $("#fullname").val();
        const email = $("#email").val();
        const skill = $("#skill").val();
        const notes = $("#notes").val();

        // Destinations
        const destinations = [];
        $("input[name='dest']:checked").each(function () {
            destinations.push($(this).val());
        });

        // Activities
        const activities = [];
        $("input[name='act']:checked").each(function () {
            activities.push($(this).val());
        });

        // Lodging
        const lodging = [];
        $("input[name='lodge']:checked").each(function () {
            lodging.push($(this).val());
        });

        // Budget
        const budget = $("input[name='budget']:checked").val() || "Not selected";

        // Build readable summary
        let msg = "Your Alpine Adventure Plan Has Been Received!\n\n";

        msg += "CONTACT INFORMATION\n";
        msg += "Name: " + name + "\n";
        msg += "Email: " + email + "\n\n";

        msg += "DESTINATIONS SELECTED:\n";
        msg += (destinations.length > 0 ? destinations.join(", ") : "None selected") + "\n\n";

        msg += "ACTIVITIES SELECTED:\n";
        msg += (activities.length > 0 ? activities.join(", ") : "None selected") + "\n\n";

        msg += "Skill Level: " + skill + "\n\n";

        msg += "LODGING PREFERENCES:\n";
        msg += (lodging.length > 0 ? lodging.join(", ") : "None selected") + "\n\n";

        msg += "Estimated Budget: " + budget + "\n\n";

        msg += "NOTES:\n";
        msg += (notes.trim() !== "" ? notes : "No additional notes") + "\n\n";

        msg += "Our team will follow up within 24 hours.";

        // Display the alert
        alert(msg);
    });



    /* ==========================================================================
       CLEAR FORM BUTTON
       ========================================================================== */

    $("#clearForm").on("click", function () {
        $("#alpineForm")[0].reset();
    });

}); // end document ready
