export async function registerUser(userData) {
  try {
    const response = await fetch(
      "https://carauctionadmin.ezulix.com/api/buyer/account/sign-up",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      }
    );

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Registration API error:", error);
    return { status: false, message: "Something went wrong!" };
  }
}

export async function sendOtp(phoneNumber) {
  try {
    const response = await fetch(
      `https:carauctionadmin.ezulix.com/api/buyer/account/send-otp/${phoneNumber}`,
      {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      }
    );

    if (!response.ok) {
      console.error("sendOtp HTTP error", response.status, response.statusText);
      return { status: false, message: `Server returned ${response.status}` };
    }

    const contentType = response.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      const data = await response.json();
      return {
        status: data.success,
        message: data.message,
        raw: data,
      };
    } else {
      const text = await response.text();
      console.warn("sendOtp non-JSON response:", text);
      return {
        status: false,
        message: "Unexpected server response",
        raw: text,
      };
    }
  } catch (error) {
    console.error("Send OTP API error:", error);
    return { status: false, message: "Network or parsing error" };
  }
}

export async function loginUser(phone, otp) {
  try {
    const response = await fetch(
      "https://carauctionadmin.ezulix.com/api/buyer/account/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userName: phone,
          otp: otp,
        }),
      }
    );

    const data = await response.json();
    console.log("Login response:", data);

    if (response.ok && data.success) {
      return { status: true, data: data.data, message: data.message };
    } else {
      return {
        status: false,
        message: data.message || "Invalid OTP or phone number",
      };
    }
  } catch (error) {
    console.error("Login API error:", error);
    return { status: false, message: "Network error or invalid response" };
  }
}
export async function completeKYC(formData, token) {
  try {
    const response = await fetch(
      "https://carauctionadmin.ezulix.com/api/buyer/kyc/submitKyc", 
      {
        method: "POST",
        headers: {
          "Authorization": Bearer `${token}`,
        },
        body: formData,
      }
    );

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("KYC API error:", error);
    return { success: false, message: "Network error" };
  }
}


