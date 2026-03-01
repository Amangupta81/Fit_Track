import './Intro.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import nutri from '../images/nutri.png';
import work from '../images/work.png';
import bmi from '../images/bmi.jpg'
import sss from '../images/sss.jpg';
import ram from '../images/Ram.jpg';
import shiv from '../images/shiv.jpg';
import aman from '../images/aman.jpg';
import track from '../images/track.webp';

function Intro() {
    return (
        <>
            <header>
                <div className="hero" id='home'>
                    <h1>Track Your Fitness Journey Like Never Before!</h1>
                    <p>Join thousands of users who are transforming their health with our innovative fitness tracker.</p>
                </div>
            </header>

            <section id="features" className="py-5">
                <div className="container text-center">
                    <h2 className="mb-4">Key Features</h2>
                    <div className="row">
                        <div className="col-md-3 feature">
                            <div className="feature-card">
                                <img src={nutri} alt="Nutrition Goals" className="img-fluid mb-3" />
                                <h3 className="feature-title">Nutrition Goals</h3>
                                <p className="feature-description">Empower your health journey with personalized nutrition goals tailored to your lifestyle for optimal health and well-being!</p>
                            </div>
                        </div>
                        <div className="col-md-3 feature">
                            <div className="feature-card">
                                <img src={work} alt="Personalized Insights" className="img-fluid mb-3" />
                                <h3 className="feature-title">Workout Tracker</h3>
                                <p className="feature-description">Stay motivated and reach your fitness milestones with our intuitive workout tracker!</p>
                            </div>
                        </div>
                        <div className="col-md-3 feature">
                            <div className="feature-card">
                                <img src={bmi} alt="Community Support" className="img-fluid mb-3" />
                                <h3 className="feature-title">BMI Checker</h3>
                                <p className="feature-description">Calculate your Body Mass Index effortlessly and gain insights into your health and fitness journey!</p>
                            </div>
                        </div>
                        <div className="col-md-3 feature">
                            <div className="feature-card">
                                <img src={sss} alt="Health Monitoring" className="img-fluid mb-3" />
                                <h3 className="feature-title">Sleep Tracker</h3>
                                <p className="feature-description">Monitor your sleep patterns to enhance rest and recovery, ensuring you wake up refreshed!</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="ezy__featured55" id='why-us'>
                <div className="ezy__featured55-shape-one"></div>
                <div className="ezy__featured55-shape-two"></div>

                <div className="container">
                    <div className="row justify-content-between">
                        <div className="col-12 col-md-6">
                            <img
                                src={track}
                                alt=""
                                className="img-fluid ezy__featured55-img"
                            />
                        </div>
                        <div className="col-12 col-md-6 col-lg-6">
                            <h2 className="ezy__featured55-heading mt-5 mt-md-0">Why Choice Us?</h2>
                            <p className="ezy__featured55-sub-heading my-4">
                                Achieving your fitness goals is easier with the right tools. Our fitness management system brings everything together — workouts, nutrition, tracking, and support — to help you stay consistent and motivated.
                            </p>
                            <div className="row justify-content-around text-center mt-5 pt-5">
                                <div class="col-4 col-md-6 mt-md-3 col-lg-4 mt-lg-0">
                                    <div className="ezy__featured55-info p-3">
                                        <h4>Track</h4>
                                        <h6>Everything</h6>
                                    </div>
                                </div>
                                <div class="col-4 col-md-6 mt-md-3 col-lg-4 mt-lg-0">
                                    <div className="ezy__featured55-info p-3">
                                        <h4>100%</h4>
                                        <h6>Personalized</h6>
                                    </div>
                                </div>
                                <div class="col-4 col-md-6 mt-md-3 col-lg-4 mt-lg-0">
                                    <div className="ezy__featured55-info p-3">
                                        <h4>24/7</h4>
                                        <h6>Access</h6>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="ezy__faq1" id='faqs'>
                <div className="container">
                    <div className="row justify-content-center mb-md-4">
                        <div className="col-lg-8 col-xl-7 text-center">
                            <h2 className="ezy__faq1-heading mb-3">Frequently Asked Questions</h2>
                            <p className="ezy__faq1-sub-heading mb-0">
                                Get quick answers to common questions about our fitness management system and how it helps you stay on track with your health goals.
                            </p>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-6">
                            <div className="ezy__faq1-item mt-4">
                                <a className="btn p-3 p-lg-4 w-100 text-start d-flex justify-content-between align-items-center ezy__faq1-btn-collapse"
                                    data-bs-toggle="collapse" href="#ezy-faq1-collapse-1" role="button" aria-expanded="true"
                                    aria-controls="ezy-faq1-collapse-1">
                                    <span>What is FitTrack?</span>
                                    <span className="fas fa-chevron-down"></span>
                                </a>
                                <div className="collapse show" id="ezy-faq1-collapse-1">
                                    <div className="ezy__faq1-content px-3 px-lg-4 pb-lg-4">
                                        <p className="opacity-50 mb-0">
                                            FitTrack is a complete fitness management system that helps you track workouts, nutrition, progress, and more — all in one place.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="ezy__faq1-item mt-4">
                                <a className="btn p-3 p-lg-4 w-100 text-start d-flex justify-content-between align-items-center ezy__faq1-btn-collapse"
                                    data-bs-toggle="collapse" href="#ezy-faq1-collapse-2" role="button" aria-expanded="false"
                                    aria-controls="ezy-faq1-collapse-2">
                                    <span>Who can use this platform?</span>
                                    <span class="fas fa-chevron-down"></span>
                                </a>
                                <div className="collapse" id="ezy-faq1-collapse-2">
                                    <div className="ezy__faq1-content px-3 px-lg-4 pb-lg-4">
                                        <p className="opacity-50 mb-0">
                                            Whether you're a beginner, personal trainer, or a fitness studio owner — FitTrack is designed to support your health and business goals.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div class="ezy__faq1-item mt-4">
                                <a class="btn p-3 p-lg-4 w-100 text-start d-flex justify-content-between align-items-center ezy__faq1-btn-collapse"
                                    data-bs-toggle="collapse" href="#ezy-faq1-collapse-3" role="button" aria-expanded="false"
                                    aria-controls="ezy-faq1-collapse-3">
                                    <span>How does workout tracking work?</span>
                                    <span class="fas fa-chevron-down"></span>
                                </a>
                                <div className="collapse" id="ezy-faq1-collapse-3">
                                    <div className="ezy__faq1-content px-3 px-lg-4 pb-lg-4">
                                        <p className="opacity-50 mb-0">
                                            You can log your exercises, set routines, and monitor your performance over time — all in one convenient place.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div class="ezy__faq1-item mt-4">
                                <a class="btn p-3 p-lg-4 w-100 text-start d-flex justify-content-between align-items-center ezy__faq1-btn-collapse"
                                    data-bs-toggle="collapse" href="#ezy-faq1-collapse-4" role="button" aria-expanded="false"
                                    aria-controls="ezy-faq1-collapse-4">
                                    <span>Can I track my meals and nutrition?</span>
                                    <span class="fas fa-chevron-down"></span>
                                </a>
                                <div className="collapse" id="ezy-faq1-collapse-4">
                                    <div className="ezy__faq1-content px-3 px-lg-4 pb-lg-4">
                                        <p className="opacity-50 mb-0">
                                            Absolutely! Our built-in nutrition tracker lets you log meals, count calories, and track macronutrients to align with your goals.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div class="ezy__faq1-item mt-4">
                                <a class="btn p-3 p-lg-4 w-100 text-start d-flex justify-content-between align-items-center ezy__faq1-btn-collapse"
                                    data-bs-toggle="collapse" href="#ezy-faq1-collapse-5" role="button" aria-expanded="false"
                                    aria-controls="ezy-faq1-collapse-5">
                                    <span>How can I calculate my BMI?</span>
                                    <span class="fas fa-chevron-down"></span>
                                </a>
                                <div className="collapse" id="ezy-faq1-collapse-5">
                                    <div className="ezy__faq1-content px-3 px-lg-4 pb-lg-4">
                                        <p className="opacity-50 mb-0">You can calculate your Body Mass Index (BMI) by dividing your weight in kilograms by your height in meters squared (BMI = weight / height²). Our fitness system includes a built-in BMI calculator to make it quick and easy.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div class="ezy__faq1-item mt-4">
                                <a class="btn p-3 p-lg-4 w-100 text-start d-flex justify-content-between align-items-center ezy__faq1-btn-collapse"
                                    data-bs-toggle="collapse" href="#ezy-faq1-collapse-6" role="button" aria-expanded="false"
                                    aria-controls="ezy-faq1-collapse-6">
                                    <span>How can personal trainers use this platform?</span>
                                    <span class="fas fa-chevron-down"></span>
                                </a>
                                <div className="collapse" id="ezy-faq1-collapse-6">
                                    <div className="ezy__faq1-content px-3 px-lg-4 pb-lg-4">
                                        <p className="opacity-50 mb-0">Personal trainers can use the platform to create and assign workout plans, monitor client progress, manage schedules, and communicate directly with clients — all from a single dashboard.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="ezy__testimonial2" id='review'>
                <div className="container">
                    <div className="row justify-content-center mb-md-4">
                        <div className="col-lg-6 text-center">
                            <h2 className="ezy__testimonial2-heading mb-4">Community Reviews</h2>
                            <p className="ezy__testimonial2-sub-heading mb-0">
                                Reaching your fitness goals is easier with the right support. Explore our tools and find the perfect fit for your journey!
                            </p>
                        </div>
                    </div>
                    <div className="row ezy__testimonial2-card">
                        <div className="col-md-4 mt-5">
                            <div className="card ezy__testimonial2-item">
                                <div className="ezy__testimonial2-icon">
                                    <img src={aman} alt="Aman Gupta" />
                                </div>
                                <div className="card-body px-lg-4 pt-4 pb-lg-5">
                                    <h4 className="ezy__testimonial2-title fs-5">Aman Gupta</h4>
                                    <div className="ezy__testimonial2-rating">
                                        <span className="fas fa-star active"></span>
                                        <span className="fas fa-star active"></span>
                                        <span className="fas fa-star active"></span>
                                        <span className="fas fa-star-half-alt active"></span>
                                        <span className="fas fa-star"></span>
                                    </div>
                                    <p className="ezy__testimonial2-content mb-0">
                                        "Fit Track has truly transformed my fitness journey. Staying on track and reaching my goals has never been easier!"
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 mt-5">
                            <div className="card ezy__testimonial2-item">
                                <div className="ezy__testimonial2-icon">
                                    <img src={ram} alt="Ram Singh" />
                                </div>
                                <div className="card-body px-lg-4 pt-4 pb-lg-5">
                                    <h4 className="ezy__testimonial2-title fs-5">Ram Singh</h4>
                                    <div className="ezy__testimonial2-rating">
                                        <span className="fas fa-star active"></span>
                                        <span className="fas fa-star active"></span>
                                        <span className="fas fa-star active"></span>
                                        <span className="fas fa-star-half-alt active"></span>
                                        <span className="fas fa-star"></span>
                                    </div>
                                    <p className="ezy__testimonial2-content mb-0">
                                        "Your complete health dashboard, all in one place. Track, manage, and improve your wellness with ease!"
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 mt-5">
                            <div className="card ezy__testimonial2-item">
                                <div className="ezy__testimonial2-icon">
                                    <img src={shiv} alt="Shivraj Jaiswal" />
                                </div>
                                <div className="card-body px-lg-4 pt-4 pb-lg-5">
                                    <h4 className="ezy__testimonial2-title fs-5">Shivraj Jaiswal</h4>
                                    <div className="ezy__testimonial2-rating">
                                        <span className="fas fa-star active"></span>
                                        <span className="fas fa-star active"></span>
                                        <span className="fas fa-star active"></span>
                                        <span className="fas fa-star-half-alt active"></span>
                                        <span className="fas fa-star"></span>
                                    </div>
                                    <p className="ezy__testimonial2-content mb-0">
                                        "The nutrition tracker keeps me aligned with my diet goals. It’s never been easier to eat smart and stay healthy!"
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Intro;
