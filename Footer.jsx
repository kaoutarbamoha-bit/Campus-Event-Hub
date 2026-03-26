export default function Footer() {
  return (
    <footer className="footer">
      <div className="container py-5">
        <div className="row g-4 align-items-start">
          <div className="col-lg-4">
            <h5 className="mb-2">Jiangxi University of Finance and Economics</h5>
            <div className="small">
              江西财经大学 · 校园活动与赛事平台<br />
              Course: Database Application Development<br />
              React + Node.js + SQLite
            </div>

            <div className="footer-card mt-3">
              <div className="fw-semibold text-white mb-1">Location</div>
              <div className="small">
                Nanchang, Jiangxi, China<br />
                (Demo information for course project)
              </div>
            </div>
          </div>

          <div className="col-lg-2 col-md-4">
            <h6 className="mb-2">Forms</h6>
            <div className="small d-flex flex-column gap-1">
              <a href="#" onClick={(e) => e.preventDefault()}>Event Application</a>
              <a href="#" onClick={(e) => e.preventDefault()}>Venue Request</a>
              <a href="#" onClick={(e) => e.preventDefault()}>Club Registration</a>
              <a href="#" onClick={(e) => e.preventDefault()}>Volunteer Form</a>
            </div>
          </div>

          <div className="col-lg-3 col-md-4">
            <h6 className="mb-2">Quick Links</h6>
            <div className="small d-flex flex-column gap-1">
              <a href="#" onClick={(e) => e.preventDefault()}>JUFE Homepage</a>
              <a href="#" onClick={(e) => e.preventDefault()}>Academic Calendar</a>
              <a href="#" onClick={(e) => e.preventDefault()}>Student Services</a>
              <a href="#" onClick={(e) => e.preventDefault()}>Library</a>
              <a href="#" onClick={(e) => e.preventDefault()}>IT Services</a>
            </div>
          </div>

          <div className="col-lg-3 col-md-4">
            <h6 className="mb-2">Contact Us</h6>
            <div className="small">
              Campus Admin Office<br />
              Email: support@jufe.edu.cn (demo)<br />
              Phone: +86-000-0000-0000 (demo)
            </div>

            <div className="footer-card mt-3">
              <div className="fw-semibold text-white mb-1">Stay Connected</div>
              <div className="small d-flex gap-3">
                <a href="#" onClick={(e) => e.preventDefault()}>WeChat</a>
                <a href="#" onClick={(e) => e.preventDefault()}>Weibo</a>
                <a href="#" onClick={(e) => e.preventDefault()}>Bilibili</a>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-light opacity-25 my-4" />
        <div className="small opacity-75">
          © {new Date().getFullYear()} JUFE • Campus Event Hub • For teaching & learning only
        </div>
      </div>
    </footer>
  );
}
