import styles from "./pastProjects.module.css";
// import BeforeAfterSlider from "../../components/BeforeAfterSlider/BeforeAfterSlider";
import BeforeAfterSlider from "@/app/components/BeforeAfterSlider/BeforeAfterSlider";

  export const metadata = {
    title: "Before & After Interior Detailing Projects",
    description: "Before and after photos of mobile interior steam cleaning, mold, pet hair, and stain removal in Skagit & Whatcom Counties.",
  };

export default function Page() {
  return (
    <main className={styles.page}>
      <h1>Past Projects</h1>

      {/* Ford Escape */}
      <section className={styles.project}>
        <h2>Ford Escape</h2>
        <p>
          The past owner placed Velcro stickers on the trunk mat and had very heavy dog hair throughout the vehicle.
        </p>

        <div className={styles.projectRow}>
          <img 
            src="/Images/EscapeTrunkMatBefore.jpg"
            alt="Trunk Mat Before"
            className={styles.projectImg}
          />
          <img 
            src="/Images/EscapeTrunkMatAfter.jpg"
            alt="Trunk Mat After"
            className={styles.projectImg}
          />
        </div>

        <p>
          The Velcro glue came off with time, agitation, and a steamer. Once removed, the mat looked brand new.
        </p>

        <div className={styles.projectRow}>
          <img 
            src="/Images/MoldyDoorPanelBefore.JPG"
            alt="Moldy Door Panel Before"
            className={styles.projectImg}
          />
          {/* <img 
            src="/Images/MoldyDoorPanalAfter.JPG"
            alt="Moldy Door Panel After"
            className={styles.projectImg}
          /> */}
        </div>

        <p >
          The Escape was left with a window open and began to mold. With the steamer, that <b>mold</b> will not be coming back.
        </p>

        {/* <div className={styles.projectRow}>
          <img 
            src="/Images/ContrastPetHair.jpg"
            alt="Contrast pet hair"
            className={styles.projectImg}
          />
        </div>

        <p>
          This seat was <b>covered</b> in dog hair. While not every strand can be removed, the results were <b>much</b> better than before.
        </p> */}
      </section>

      {/* Jeep Grand Cherokee */}
      <section className={styles.project}>
        <h2>Jeep Grand Cherokee</h2>
        <p justify-content="center">
          This Jeep is the perfect example of a maintenance package—well taken care of with only light dirt.
        </p>

        <div className={styles.sliderCenterWrapper}>
          <BeforeAfterSlider
            beforeImg="/Images/JeepFrontPassangerBefore.JPG"
            afterImg="/Images/JeepFrontPassangerAfter.JPG"
            altText="Front Passenger Floor"
          />
        </div>

        {/* <div className={styles.projectRow}>
          <img 
            src="/Images/JeepFrontPassangerBefore.JPG"
            alt="Front Passenger Before"
            className={styles.projectImg}
          />
          <img 
            src="/Images/JeepFrontPassangerAfter.JPG"
            alt="Front Passenger After"
            className={styles.projectImg}
          />
        </div> */}

        <p>Once cleaned, the floor looked outstanding.</p>
      </section>

      {/* Subaru Crosstrek */}
      <section className={styles.project}>
        <h2>Subaru Crosstrek</h2>
        <p>
          This Subaru had typical road grime and dirt tracked in from daily use.
        </p>
          <div className={styles.sliderCenterWrapper}>
            <BeforeAfterSlider
              beforeImg="/Images/CrosstrekDriverFloorBefore.jpg"
              afterImg="/Images/CrosstrekDriverFloorAfter.jpg"
              altText="Driver Floor"
            />
          </div>
        

        {/* <div className={styles.projectRow}>
          <img 
            src="/Images/CrosstrekDriverFloorBefore.jpg"
            alt="Driver Floor Before"
            className={styles.projectImg}
          />
          <img 
            src="/Images/CrosstrekDriverFloorAfter.jpg"
            alt="Driver Floor After"
            className={styles.projectImg}
          />
        </div> */}

        <p>A quick vacuum and steam was all it needed to look brand new.</p>
      </section>

      {/* HeadLights */}
<section className={styles.project}>
  <h2>Headlights</h2>
  <p>
    Headlights can become cloudy and yellowed over time...
  </p>

  <div className={styles.projectRow}>
    <BeforeAfterSlider 
      beforeImg="/Images/passanger_headlight_1_before.jpg"
      afterImg="/Images/passenger_headlight_1_after.jpg"
      altText="Passenger Headlight"
    />
    
    <BeforeAfterSlider
      beforeImg="/Images/Driver_headlight_1_before.jpg"
      afterImg="/Images/driver_headlight_1_after.jpg"
      altText="Driver Headlight"
    />
    
  </div>
</section>
    </main>
  );
}