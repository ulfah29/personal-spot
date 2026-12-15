import { useEffect, useState } from 'react';
import '../styles.css';
import PDFDownloader from "../../../lib/PDFDownloader";
import RESUME_PDF from '../../../assets/CV-ULFAH-ASMANIAH.pdf';

function Intro() {
  const [showSuccessInfo, setShowSuccessInfo] = useState(false);

  useEffect(() => {
    if (showSuccessInfo) {
      setTimeout(() => {
        setShowSuccessInfo(false);
      }, 3000);
    }
  }, [showSuccessInfo]);

  const handleClickDownload = async () => {
    const result = await PDFDownloader(RESUME_PDF, "RESUME_ULFAH_ASMANIAH.pdf");
    setShowSuccessInfo(result.success);
  };

  return (
    <div className="contentSection" id="intro">
      {showSuccessInfo && (
        <div className="infoAlertSucced" role="alert">
          <p>Resume downloaded successfully. Looking forward to connecting.</p>
        </div>
      )}
      <h1>I turn complex flows into interfaces people <p className="color-purple">trust.</p></h1>
      <p>Frontend engineer who works closely with design and product to build thoughtful experiences 
        for business-critical flows. Previously built payment experiences at Tokopedia, one of 
        Indonesia's largest e-commerce platforms. Now looking for frontend roles where engineering, 
        product, and UX come together.</p>

      <div className="introButtonGroup">
        {/* <button type="button" className="btn btn-dark">See my work</button> */}
        <button type="button" className="btn btn-outline-secondary" onClick={handleClickDownload}>Download Resume</button>
      </div>
    </div>
  )
}

export default Intro;