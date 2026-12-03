export const contactDestinations = {
  email: "thinkficialengineeringnetwork@gmail.com",
  whatsapp: "2349082965308",
};

export function validateContact(data) {
  const errors = {};
  const labels = { name: "your full name", email: "your email address", phone: "your phone number", message: "a message" };
  for (const [field, label] of Object.entries(labels)) {
    if (!data[field]?.trim()) errors[field] = `Please enter ${label}.`;
  }
  if (data.email?.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = "Enter an email address such as name@example.com.";
  }
  for (const [field, limit] of Object.entries({ name: 120, email: 254, phone: 35, message: 2000 })) {
    if (data[field]?.length > limit) errors[field] = `Please use ${limit} characters or fewer.`;
  }
  return errors;
}

export function buildContactDrafts(data) {
  const cleaned = Object.fromEntries(Object.entries(data).map(([key, value]) => [key, value.trim()]));
  const message = `Hello Thinkficial Engineering Network,\n\nI am contacting you through your website.\n\nName: ${cleaned.name}\nEmail: ${cleaned.email}\nPhone: ${cleaned.phone}\n\nMessage:\n${cleaned.message}`;
  return {
    email: `mailto:${contactDestinations.email}?subject=${encodeURIComponent("TEN Website Enquiry")}&body=${encodeURIComponent(message)}`,
    whatsapp: `https://wa.me/${contactDestinations.whatsapp}?text=${encodeURIComponent(message)}`,
  };
}
