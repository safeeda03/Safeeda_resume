let age = 22;

let my_name = "safeeda";


// =====================================================
// FUNCTION
// =====================================================

function clean_utensil() {

}

clean_utensil();


// =====================================================
// GREETING
// =====================================================

function greet_person(name) {

  alert("Hi, welcome to my webpage " + name);

}


// Do not automatically call it
// greet_person("safeeda");


// =====================================================
// ALERT
// =====================================================

let user_response;

// Do not automatically show alert
// user_response = alert("This is an alert POP UP");

console.log(user_response);


// =====================================================
// AGE CHECKING
// =====================================================

if (age > 21) {

  console.log("You are free to go in");

}

else if (age > 18) {

  console.log("Entry only with a guardian");

}

else {

  console.log("Entry denied");

}


// =====================================================
// FOR LOOP
// =====================================================

for (let counter = 1; counter <= 10; counter++) {

  console.log(
    "The current value of the counter variable is "
    + counter
  );

  console.log("safeeda");

}


// =====================================================
// GOOGLE APPS SCRIPT URL
// =====================================================

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxRNJGK7_VDJ0TuOHLmG02zWKPKeMbXZUSlTYZWCZps0GVSOOtUl71tIhhPJCRkq2Ds/exec";


// =====================================================
// EDUCATION CLICK
// =====================================================

let control_of_education =
  document.getElementById("edu");

control_of_education.addEventListener(
  "click",
  function () {

    control_of_education.innerHTML =
      "Education was clicked!";

  }
);


// =====================================================
// ADMIN SECTION
// =====================================================

let control_of_admin_section =
  document.getElementById("login");


function ShowAdminLogin() {

  control_of_admin_section.style.display =
    "block";

  control_of_admin_section.scrollIntoView({
    behavior: "smooth"
  });

}


// =====================================================
// ADMIN FORM
// =====================================================

let control_of_admin_forms =
  document.getElementById("admin-form");


let control_of_user_responses_section =
  document.getElementById("user");


control_of_admin_forms.addEventListener(
  "submit",
  async function (event) {

    event.preventDefault();


    let username =
      document.getElementById(
        "input_username"
      ).value;


    let password =
      document.getElementById(
        "input_password"
      ).value;


    try {

      const response = await fetch(
        GOOGLE_SCRIPT_URL,
        {

          method: "POST",

          headers: {
            "Content-Type":
              "text/plain;charset=utf-8"
          },

          body: JSON.stringify({

            action: "login",

            username: username,

            password: password

          })

        }
      );


      const result =
        await response.json();


      if (result.success) {

        alert("Access granted!");


        control_of_admin_section.style.display =
          "none";


        control_of_user_responses_section.style.display =
          "block";


        get_messages();

      }

      else {

        alert("Access denied!");

      }

    }

    catch (error) {

      console.log(
        "Login error:",
        error
      );


      alert(
        "Unable to connect to Google Sheet!"
      );

    }

  }
);


// =====================================================
// TOGGLE THEME
// =====================================================

let control_of_toggleBtn =
  document.getElementById("toggle");


control_of_toggleBtn.addEventListener(
  "click",
  function () {

    document.body.classList.toggle(
      "dark-theme"
    );

  }
);


// =====================================================
// CONTACT FORM
// =====================================================

let control_of_contact_form =
  document.getElementById("contact-form");


control_of_contact_form.addEventListener(
  "submit",
  async function (event) {

    event.preventDefault();


    let name =
      document.getElementById("name").value;


    let email =
      document.getElementById("email").value;


    let msg =
      document.getElementById("message").value;


    try {

      const response = await fetch(
        GOOGLE_SCRIPT_URL,
        {

          method: "POST",

          headers: {
            "Content-Type":
              "text/plain;charset=utf-8"
          },

          body: JSON.stringify({

            action: "save_message",

            name: name,

            email: email,

            msg: msg

          })

        }
      );


      const result =
        await response.json();


      if (result.success) {

        alert(
          "Message submitted successfully!"
        );


        control_of_contact_form.reset();

      }

      else {

        alert(
          "Message could not be saved!"
        );


        console.log(result);

      }

    }

    catch (error) {

      console.log(
        "Error sending message:",
        error
      );


      alert(
        "Unable to connect to Google Sheet!"
      );

    }

  }
);


// =====================================================
// GET MESSAGES FROM GOOGLE SHEET
// =====================================================

async function get_messages() {

  try {

    const response =
      await fetch(GOOGLE_SCRIPT_URL);


    const result =
      await response.json();


    if (!result.success) {

      alert(
        "Could not get messages!"
      );


      console.log(result);


      return;

    }


    let control_of_user_responses_div =
      document.getElementById(
        "user-responses"
      );


    // Clear old messages

    control_of_user_responses_div.innerHTML =
      "";


    result.messages.forEach(
      function (message) {

        let control_of_new_div =
          document.createElement("div");


        control_of_new_div.innerHTML = `

          <p>
            <strong>Name:</strong>
            ${message.name}
          </p>

          <p>
            <strong>Email:</strong>
            ${message.email}
          </p>

          <p>
            <strong>Message:</strong>
            ${message.msg}
          </p>

          <p>
            <strong>Date:</strong>
            ${message.date}
          </p>

          <hr>

        `;


        control_of_user_responses_div.appendChild(
          control_of_new_div
        );

      }
    );

  }

  catch (error) {

    console.log(
      "Error getting messages:",
      error
    );


    alert(
      "Unable to load messages!"
    );

  }

}