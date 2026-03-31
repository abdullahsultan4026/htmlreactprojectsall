export default function Html7() {
  return (
    <div>

      <h1
        style={{
          textAlign: "center",
          textDecoration: "underline",
          fontSize: "40px",
          color: "rgb(0, 0, 97)"
        }}
      >
        <strong>My Resume:</strong>
      </h1>

      <h1 style={{ textDecoration: "underline", color: "rgb(0, 0, 97)" }}>
        Profile photo:
      </h1>

      <img
        src="/1000006165.jpg"
        alt="profile"
        style={{
          height: "200px",
          width: "200px",
          borderRadius: "150px"
        }}
      />

      <p>Name : Abdullah Sultan</p>
      <p>Email : abdullahsultan4026@gmail.com</p>
      <p>Contact : 03244059654</p>

      <h1 style={{ textDecoration: "underline", color: "rgb(0, 0, 97)" }}>
        Summary:
      </h1>

      <p>I am learning AI Powered Web Development</p>
      <p>I have interest in this field.</p>

      <h1 style={{ textDecoration: "underline", color: "rgb(0, 0, 97)" }}>
        Education:
      </h1>

      <p>Matric Qualification : GM School (2023)</p>
      <p>Inter Qualification : KIPS College (2025)</p>
      <p>
        BSCS (1<sup>st</sup> Semester) : Superior University (2025)
      </p>

      <h1 style={{ textDecoration: "underline", color: "rgb(0, 0, 97)" }}>
        Skills:
      </h1>

      <p>Learning Web Development Student</p>

      <br />

      <button style={{ backgroundColor: "black" }}>
        <a href="/MyHobbies.html" style={{ color: "white", textDecoration: "none" }}>
          My Hobbies
        </a>
      </button>

      <button style={{ backgroundColor: "black", marginLeft: "10px" }}>
        <a href="/Mycontact.html" style={{ color: "white", textDecoration: "none" }}>
          My Contact
        </a>
      </button>

    </div>
  );
}