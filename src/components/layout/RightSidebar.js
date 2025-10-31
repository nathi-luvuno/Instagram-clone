import React from 'react';
import './RightSidebar.css'; // optional

const RightSidebar = () => {
  return (
    <aside id="right-sidebar">
      <div className="account-switch">
        <a href="https://www.instagram.com/nathi.luvuno/"></a>
        <img style={{width: "44px"}} src="/assets/My profile picture.png" alt=""/>
        <a href="https://www.instagram.com/nathi.luvuno/">nathi.luvuno</a>
        <span>Switch</span>
      </div>

      <div className="suggestion-card">
        <div className="suggestion-header">
          <span>Suggested for you</span>
          <a href="https://www.instagram.com/explore/people/">See All</a>
        </div>

        <div className="suggested-accounts">
          <div className="account">
            <a href="https://www.instagram.com/mandy_pickle/"></a>
            <img src="/assets/mandy_pickle's profile picture.png" alt=""/>

            <div className="suggested-user">
              <a href="https://www.instagram.com/mandy_pickle/"><span>mandy_pickle</span></a>
              <span>Followed by zamaa_luvuno</span>
            </div>

            <div className="follow-suggested-user">
              <span>Follow</span>
            </div>
          </div>

          <div className="account">
            <a href="https://www.instagram.com/real.skha/"></a>
            <img src="/assets/real.skha's profile picture.png" alt=""/>

            <div className="suggested-user">
              <a href="https://www.instagram.com/real.skha/"><span>kwa_nda12</span></a>
              <span>Followed by zothandoo</span>
            </div>

            <div className="follow-suggested-user">
              <span>Follow</span>
            </div>
          </div>

          <div className="account">
            <a href="https://www.instagram.com/thando.dumaa/"></a>
            <img src="/assets/thando.dumaa's profile picture.png" alt=""/>

            <div className="suggested-user">
              <a href="https://www.instagram.com/thando.dumaa/"><span>thando.dumaa</span></a>
              <span>Followed by iamowamiiie</span>
            </div>

            <div className="follow-suggested-user">
              <span>Follow</span>
            </div>
          </div>

          <div className="account">
            <a href="https://www.instagram.com/zee_gubevu/"></a>
            <img src="/assets/zee_gubevu's profile picture.png" alt=""/>

            <div className="suggested-user">
              <a href="https://www.instagram.com/zee_gubevu/"><span>zee_gubevu</span></a>
              <span>Followed by sams_chronicle + 6...</span>
            </div>

            <div className="follow-suggested-user">
              <span>Follow</span>
            </div>
          </div>

          <div className="account">
            <a href="https://www.instagram.com/lu.sanda_official/"></a>
            <img src="/assets/lu.sanda_official's profile picture.png" alt=""/>

            <div className="suggested-user">
              <a href="https://www.instagram.com/lu.sanda_official/"><span>lu.sanda_official</span></a>
              <span>Lusanda Dube</span>
            </div>

            <div className="follow-suggested-user">
              <span>Follow</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer">
        <nav>
          <a href="https://about.instagram.com/"><span>About</span></a>
          <a href="https://help.instagram.com/"><span>Help</span></a>
          <a href="https://about.instagram.com/blog/"><span>Press</span></a>
          <a href="https://developers.facebook.com/docs/instagram"><span>API</span></a>
          <a href="https://about.instagram.com/about-us/careers"><span>Jobs</span></a>
          <a href="https://www.instagram.com/legal/privacy/"><span>Privacy</span></a>
          <a href="https://www.instagram.com/legal/terms/"><span>Terms</span></a>
          <a href="https://www.instagram.com/explore/locations/"><span>Locations</span></a>
          <a href="https://www.instagram.com/language/preferences/"><span>Language</span></a>
          <a href="https://www.instagram.com/accounts/meta_verified/?entrypoint=web_footer"><span>Meta Verified</span></a>
        </nav>

        <span>© 2025 INSTAGRAM FROM NKOSINATHI LUVUNO</span>
      </div>
    </aside>
  );
};

export default RightSidebar;