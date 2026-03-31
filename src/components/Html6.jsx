export default function Html6() {
  return (
    <div>
      <h2 style={{ textAlign: "center", textDecoration: "underline" }}>
        STUDENT REGISTRATION FORM
      </h2>

      <form>
        <table border="1">
          <tbody>

            <tr>
              <td>First Name</td>
              <td>
                <input type="text" placeholder="Max 30 characters A-Z" />
              </td>
            </tr>

            <tr>
              <td>Last Name</td>
              <td>
                <input type="text" placeholder="Max 30 characters A-Z" />
              </td>
            </tr>

            <tr>
              <td>Date of Birth</td>
              <td>
                <select>
                  <option>Month</option>
                  <option>January</option>
                  <option>February</option>
                </select>

                <select>
                  <option>Day</option>
                  <option>1</option>
                  <option>2</option>
                </select>

                <select>
                  <option>Year</option>
                  <option>2000</option>
                  <option>2001</option>
                </select>
              </td>
            </tr>

            <tr>
              <td>Email</td>
              <td>
                <input type="email" placeholder="Enter Email" />
              </td>
            </tr>

            <tr>
              <td>Mobile Number</td>
              <td>
                <input type="text" placeholder="10 digit number" />
              </td>
            </tr>

            <tr>
              <td>Gender</td>
              <td>
                <input type="radio" name="gender" /> Male
                <input type="radio" name="gender" /> Female
              </td>
            </tr>

            <tr>
              <td>Address</td>
              <td>
                <textarea placeholder="Enter address"></textarea>
              </td>
            </tr>

            <tr>
              <td>City</td>
              <td>
                <input type="text" placeholder="Enter city" />
              </td>
            </tr>

            <tr>
              <td>Pin Code</td>
              <td>
                <input type="text" placeholder="Pin Code" />
              </td>
            </tr>

            <tr>
              <td>State</td>
              <td>
                <input type="text" placeholder="State" />
              </td>
            </tr>

            <tr>
              <td>Country</td>
              <td>
                <input type="text" placeholder="Country" />
              </td>
            </tr>

            <tr>
              <td>Hobbies</td>
              <td>
                <input type="checkbox" /> Drawing
                <input type="checkbox" /> Singing
                <input type="checkbox" /> Dancing
              </td>
            </tr>

            <tr>
              <td>Course</td>
              <td>
                <input type="radio" name="course" /> BCA
                <input type="radio" name="course" /> B.COM
                <input type="radio" name="course" /> B.SC
              </td>
            </tr>

            <tr>
              <td></td>
              <td>
                <input type="submit" />
                <input type="reset" />
              </td>
            </tr>

          </tbody>
        </table>
      </form>
    </div>
  );
}