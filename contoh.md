import React, {useState} from "react";
export default (props) => {
	const [input1, onChangeInput1] = useState('');
	const [input2, onChangeInput2] = useState('');
	return (
		<div className="flex flex-col bg-white">
			<div className="self-stretch bg-[#E2E1D4] pt-[45px]">
				<div className="self-stretch relative mb-[103px] mx-14">
					<div className="flex flex-col items-start self-stretch bg-cover bg-center pt-[31px]"
						style={{
							backgroundImage: 'url(https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/tx3pq9qc_expires_30_days.png)',
						}}
						>
						<div className="flex items-center self-stretch mb-[23px] ml-[50px] mr-9">
							<button className="flex flex-col shrink-0 items-start text-left py-[13px] px-[29px] mr-[15px] rounded-[30px] border-0" 
								style={{
									background: "linear-gradient(180deg, #4B4933, #E2E1D4, #FFFFFF)"
								}}
								onClick={()=>alert("Pressed!")}>
								<span className="text-white text-sm font-bold" >
									{"About Me"}
								</span>
							</button>
							<button className="flex flex-col shrink-0 items-start text-left py-[13px] px-[35px] mr-[17px] rounded-[30px] border-0" 
								style={{
									background: "linear-gradient(180deg, #4B4933, #E2E1D4, #FFFFFF)"
								}}
								onClick={()=>alert("Pressed!")}>
								<span className="text-white text-sm" >
									{"Projects"}
								</span>
							</button>
							<button className="flex flex-col shrink-0 items-start text-left py-[13px] px-[21px] mr-[15px] rounded-[30px] border-0" 
								style={{
									background: "linear-gradient(180deg, #4B4933, #E2E1D4, #FFFFFF)"
								}}
								onClick={()=>alert("Pressed!")}>
								<span className="text-white text-sm" >
									{"Experiences"}
								</span>
							</button>
							<button className="flex flex-col shrink-0 items-start text-left py-[13px] px-[19px] rounded-[30px] border-0" 
								style={{
									background: "linear-gradient(180deg, #4B4933, #E2E1D4, #4B4933)"
								}}
								onClick={()=>alert("Pressed!")}>
								<span className="text-white text-sm font-bold" >
									{"Achievements"}
								</span>
							</button>
							<div className="flex-1 self-stretch">
							</div>
							<button className="flex flex-col shrink-0 items-start bg-white text-left py-2 px-12 rounded-[30px] border-0"
								onClick={()=>alert("Pressed!")}>
								<span className="text-[#4B4933] text-[22px] font-bold" >
									{"CV"}
								</span>
							</button>
						</div>
						<div className="flex items-center mb-[57px] ml-[50px] gap-[25px]">
							<button className="flex flex-col shrink-0 items-start text-left py-[13px] px-[19px] rounded-[30px] border-0" 
								style={{
									background: "linear-gradient(180deg, #4B4933, #E2E1D4, #FFFFFF)"
								}}
								onClick={()=>alert("Pressed!")}>
								<span className="text-white text-sm font-bold" >
									{"Skills & Certification"}
								</span>
							</button>
							<button className="flex flex-col shrink-0 items-start text-left py-[13px] px-9 rounded-[30px] border-0" 
								style={{
									background: "linear-gradient(180deg, #4B4933, #E2E1D4, #FFFFFF)"
								}}
								onClick={()=>alert("Pressed!")}>
								<span className="text-white text-sm" >
									{"Contact"}
								</span>
							</button>
						</div>
						<div className="flex flex-col items-center self-stretch">
							<div className="flex flex-col items-center">
								<span className="text-[#4B4933] text-[100px]" >
									{"Portofolio"}
								</span>
								<span className="text-white text-[100px]" >
									{"Sophia Bennett"}
								</span>
							</div>
						</div>
						<div className="flex flex-col items-center self-stretch mb-[193px]">
							<button className="flex flex-col items-start text-left py-2.5 px-[46px] rounded-[30px] border-0" 
								style={{
									background: "linear-gradient(180deg, #4B4933, #E2E1D4, #4B4933)"
								}}
								onClick={()=>alert("Pressed!")}>
								<span className="text-white text-[19px] font-bold" >
									{"AI Engineer | UI/UX Enthusiast"}
								</span>
							</button>
						</div>
					</div>
					<div className="flex flex-col items-center self-stretch absolute bottom-[-49px] right-0 left-0">
						<div className="flex flex-col items-start bg-cover bg-center py-14 px-60"
							style={{
								backgroundImage: 'url(https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/gk3vdf29_expires_30_days.png)',
							}}
							>
							<span className="text-white text-[40px]" >
								{"Let’s Started!"}
							</span>
						</div>
					</div>
				</div>
				<div className="flex justify-between items-start self-stretch max-w-[1068px] mb-[132px] mx-auto">
					<span className="text-[#4B4933] text-[80px] mt-3.5" >
						{"About Me"}
					</span>
					<div className="flex flex-col shrink-0 items-start relative">
						<img
							src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/dft1im6x_expires_30_days.png"} 
							className="w-[557px] h-[359px] object-fill"
						/>
						<span className="text-[#4B4933] text-xl w-[633px] absolute bottom-[42px] right-[440px]" >
							{"I am an AI Engineer passionate about building intelligent systems and designing user-friendly digital experiences. With a background in machine learning and computer vision, I enjoy creating solutions that are both efficient and intuitive. I am a collaborative, fast learner who continuously seeks to grow and adapt in the evolving tech industry."}
						</span>
					</div>
				</div>
				<div className="flex flex-col items-start self-stretch relative pl-3 mb-[114px]">
					<div className="flex items-start self-stretch bg-[#E2E1D4]">
						<div className="flex flex-1 flex-col items-start mt-[33px] ml-[47px] mr-8 gap-[43px]">
							<button className="flex flex-col items-start bg-[#4B4933] text-left py-[9px] px-[63px] ml-[60px] rounded-[60px] border-0" 
								style={{
									boxShadow: "-10px -9px 7px #00000040"
								}}
								onClick={()=>alert("Pressed!")}>
								<span className="text-[#E2E1D4] text-[70px]" >
									{"Projects"}
								</span>
							</button>
							<div className="flex flex-col items-start self-stretch bg-[#FFFFFF80] py-[38px] pr-[52px] rounded-[50px]">
								<span className="text-[#4B4933] text-[22px] font-bold mb-[19px] ml-[52px]" >
									{"Women Safety & Assistance App"}
								</span>
								<span className="text-[#4B4933] text-xl mb-[19px] ml-[52px]" >
									{"Developed a mobile application focused on enhancing safety and support for women through smart and accessible features."}
								</span>
								<span className="text-[#4B4933] text-xl w-[464px] mb-[21px] ml-[52px]" >
									{"Tech Stack:\nFlutter • Firebase • Google Maps API • Figma"}
								</span>
								<span className="text-[#4B4933] text-xl w-[343px] mb-[21px] ml-[52px]" >
									{"Highlights:\n✔ Emergency panic button ✔ Real-time location tracking ✔ Female-friendly service features ✔ User-centered UI/UX design"}
								</span>
								<span className="text-[#4B4933] text-xl w-[388px] mb-[25px] ml-[52px]" >
									{"International Recognition:\nGlobal Women Tech Challenge 2025"}
								</span>
								<button className="flex flex-col items-start bg-[#4B49334D] text-left py-[9px] px-[53px] ml-[50px] rounded-[30px] border-0"
									onClick={()=>alert("Pressed!")}>
									<span className="text-white text-xl font-bold" >
										{"View on Dribbble"}
									</span>
								</button>
							</div>
						</div>
						<div className="flex flex-col shrink-0 items-start my-[75px]">
							<div className="flex items-start mb-[13px] gap-12">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/jfwkhawx_expires_30_days.png"} 
									className="w-[164px] h-[120px] mt-[114px] object-fill"
								/>
								<input
									placeholder={"Smart Budgeting App"}
									value={input1}
									onChange={(event)=>onChangeInput1(event.target.value)}
									className="shrink-0 text-[#4B4933] bg-[#FFFFFF1A] text-[50px] py-[55px] px-[58px] rounded-[50px] border-0" 
									style={{
										boxShadow: "-14px 18px 20px #00000040"
									}}
								/>
							</div>
							<div className="flex items-center mb-[34px] ml-4 gap-[22px]">
								<button className="flex flex-col shrink-0 items-start bg-[#FFFFFF1A] text-left py-[59px] px-[86px] rounded-[50px] border-0" 
									style={{
										boxShadow: "-14px 18px 20px #00000040"
									}}
									onClick={()=>alert("Pressed!")}>
									<span className="text-[#4B4933] text-[70px] text-center w-[239px]" >
										{"Assistance App"}
									</span>
								</button>
								<div className="flex flex-col shrink-0 items-start gap-2.5">
									<img
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/obfuw6ku_expires_30_days.png"} 
										className="w-[9px] h-[9px] object-fill"
									/>
									<img
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/68e25sj5_expires_30_days.png"} 
										className="w-[9px] h-2.5 object-fill"
									/>
									<img
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/xdac270t_expires_30_days.png"} 
										className="w-[9px] h-[9px] object-fill"
									/>
								</div>
							</div>
							<input
								placeholder={"UI/UX Design"}
								value={input2}
								onChange={(event)=>onChangeInput2(event.target.value)}
								className="text-[#4B4933] bg-[#FFFFFF1A] text-[50px] py-[55px] px-[97px] ml-[212px] rounded-[50px] border-0" 
								style={{
									boxShadow: "-14px 15px 20px #00000040"
								}}
							/>
						</div>
					</div>
					<img
						src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/3n669m0o_expires_30_days.png"} 
						className="w-[585px] h-[599px] absolute bottom-32 left-0 object-fill"
					/>
				</div>
				<div className="flex flex-col items-start self-stretch py-[70px] mb-[29px]" 
					style={{
						background: "linear-gradient(180deg, #4B4933, #E2E1D4)"
					}}>
					<div className="flex flex-col items-center self-stretch mb-[85px]">
						<div className="flex items-center">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/yv440oln_expires_30_days.png"} 
								className="w-[174px] h-[1px] mr-[15px] object-fill"
							/>
							<span className="text-white text-[80px] mr-[22px]" >
								{"Experiences"}
							</span>
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/dbhc1yij_expires_30_days.png"} 
								className="w-[174px] h-[1px] object-fill"
							/>
						</div>
					</div>
					<div className="flex items-center self-stretch max-w-[946px] mb-[31px] mx-auto gap-[62px]">
						<div className="flex flex-1 flex-col items-start bg-[#E2E1D433] py-[27px] rounded-[30px]">
							<div className="flex flex-col items-center self-stretch mb-[21px]">
								<div className="flex flex-col items-start bg-cover bg-center pt-[151px] pl-[254px] pr-7"
									style={{
										backgroundImage: 'url(https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/iewyuzdi_expires_30_days.png)',
									}}
									>
									<span className="text-white text-[50px] font-bold mb-2.5" >
										{"01"}
									</span>
								</div>
							</div>
							<span className="text-[#F3B7B0] text-xl font-bold mb-[9px] ml-[41px]" >
								{"Laboratory Assistant"}
							</span>
							<span className="text-white text-[19px] font-bold mb-[19px] ml-10" >
								{"Tech University of Melbourne"}
							</span>
							<div className="flex flex-col items-center self-stretch">
								<span className="text-white text-[17px] w-[344px]" >
									{"Assisted in teaching programming and laboratory sessions Managed software installation and lab systems Evaluated student practicum performance"}
								</span>
							</div>
						</div>
						<div className="flex flex-1 flex-col items-start bg-[#E2E1D433] py-[27px] rounded-[30px]">
							<div className="flex flex-col items-center self-stretch mb-[22px]">
								<div className="flex flex-col items-start bg-cover bg-center pt-[151px] pl-[218px] pr-4"
									style={{
										backgroundImage: 'url(https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/73gicpf6_expires_30_days.png)',
									}}
									>
									<span className="text-white text-[50px] font-bold mb-2.5" >
										{"02"}
									</span>
								</div>
							</div>
							<span className="text-[#F3B7B0] text-xl font-bold mb-2.5 ml-[41px]" >
								{"Frontend Developer Intern"}
							</span>
							<span className="text-white text-[19px] font-bold mb-[22px] ml-[41px]" >
								{"NovaTech Solutions"}
							</span>
							<div className="flex flex-col items-center self-stretch">
								<span className="text-white text-[17px] w-[329px]" >
									{"Developed responsive web interfaces for company projects Collaborated with designers and backend developers Optimized UI performance and user experience"}
								</span>
							</div>
						</div>
					</div>
					<div className="flex items-center self-stretch max-w-[1014px] mb-[120px] mx-auto gap-[29px]">
						<div className="flex flex-1 flex-col items-start relative pt-[27px] pl-[34px]">
							<div className="flex flex-col items-start bg-[#E2E1D433] py-7 pl-[39px] pr-11 rounded-[30px]">
								<div className="flex flex-col items-start bg-cover bg-center pt-[146px] pl-[282px] pr-[15px] mb-[23px]"
									style={{
										backgroundImage: 'url(https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/mb2fnhy2_expires_30_days.png)',
									}}
									>
									<span className="text-white text-[50px] font-bold mb-3.5" >
										{"03"}
									</span>
								</div>
								<span className="text-[#F3B7B0] text-xl font-bold mb-3.5" >
									{"AI Research Assistant"}
								</span>
								<span className="text-white text-lg font-bold mb-[23px]" >
									{"Global AI Research Lab"}
								</span>
								<span className="text-white text-[17px] w-[343px]" >
									{"Conducted research on machine learning and computer vision Prepared datasets and performed data preprocessing Assisted in writing research reports and documentation"}
								</span>
							</div>
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/og4edtd0_expires_30_days.png"} 
								className="w-[78px] h-[82px] absolute top-0 left-0 object-fill"
							/>
						</div>
						<div className="flex flex-1 flex-col items-start relative pt-[25px] pl-[26px]">
							<div className="flex flex-col items-start bg-[#E2E1D433] py-[27px] rounded-[30px]">
								<div className="flex flex-col items-start bg-cover bg-center pt-[149px] pl-[226px] pr-[17px] mb-[21px] ml-[61px]"
									style={{
										backgroundImage: 'url(https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/92wqw2ej_expires_30_days.png)',
									}}
									>
									<span className="text-white text-[50px] font-bold mb-[11px]" >
										{"04"}
									</span>
								</div>
								<span className="text-[#F3B7B0] text-lg font-bold mb-3 ml-[41px]" >
									{"UI/UX Designer Intern"}
								</span>
								<span className="text-white text-[19px] font-bold mb-[19px] ml-10" >
									{"Creative Digital Studio"}
								</span>
								<span className="text-white text-[17px] w-[339px] mx-[51px]" >
									{"Designed mobile and web application interfaces using Figma Conducted user research and usability testing Created wireframes, prototypes, and design systems"}
								</span>
							</div>
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/hd9gmgcq_expires_30_days.png"} 
								className="w-[81px] h-20 absolute top-0 left-0 object-fill"
							/>
						</div>
					</div>
					<div className="flex flex-col items-center self-stretch mb-[62px]">
						<img
							src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/szahi3sg_expires_30_days.png"} 
							className="w-[344px] h-[19px] object-fill"
						/>
					</div>
					<div className="flex flex-col items-center self-stretch mb-[76px]">
						<span className="text-white text-[80px]" >
							{"Achievements"}
						</span>
					</div>
					<div className="flex items-center mb-[57px] ml-[105px]">
						<button className="flex flex-col shrink-0 items-start bg-[#4B4933] text-left py-[21px] px-[68px] mr-[47px] rounded-[63px] border-0" 
							style={{
								boxShadow: "-8px -8px 8px #00000040"
							}}
							onClick={()=>alert("Pressed!")}>
							<span className="text-[#E2E1D4] text-[65px]" >
								{"Competition"}
							</span>
						</button>
						<img
							src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/gxweq4rj_expires_30_days.png"} 
							className="w-[81px] h-20 mr-[9px] object-fill"
						/>
						<img
							src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/nm1dju4e_expires_30_days.png"} 
							className="w-[85px] h-[87px] mr-[9px] object-fill"
						/>
						<img
							src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/vhldtfga_expires_30_days.png"} 
							className="w-[89px] h-[87px] object-fill"
						/>
					</div>
					<div className="flex flex-col self-stretch max-w-[1002px] mx-auto">
						<span className="text-[#4B4933] text-[25px] mb-7 mr-[25px]" >
							{"Winner – Women in Tech Innovation Challenge 2025. Developed an impactful technology solution focused on women’s safety and digital empowerment"}
						</span>
						<div className="self-stretch bg-[#4B4933] h-[1px] mb-[19px] mx-2">
						</div>
						<span className="text-[#4B4933] text-[25px] mb-7 mx-2" >
							{"Top 3 – International AI Project Competition 2024. Presented a machine learning-based system with high accuracy and real-world application"}
						</span>
						<div className="self-stretch bg-[#4B4933] h-[1px] mb-5 ml-3">
						</div>
						<span className="text-[#4B4933] text-[25px] mb-[29px] mx-2" >
							{"Best UI/UX Design Award – Digital Product Showcase 2025. Recognized for creating a user-centered and visually appealing mobile application design"}
						</span>
						<div className="self-stretch bg-[#4B4933] h-[1px] mb-5 ml-3">
						</div>
						<span className="text-[#4B4933] text-[25px] mx-[11px]" >
							{"Finalist – Global Student Hackathon 2024. Collaborated in a team to develop an innovative tech solution within a limited time frame"}
						</span>
					</div>
				</div>
				<div className="flex flex-col items-center self-stretch mb-[98px]">
					<img
						src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/8ulawz8o_expires_30_days.png"} 
						className="w-[344px] h-[19px] object-fill"
					/>
				</div>
				<div className="flex flex-col items-center self-stretch mb-[91px]">
					<span className="text-[#999999] text-[80px] text-center w-[332px]" >
						{"Skills & Certification"}
					</span>
				</div>
				<div className="flex items-center self-stretch relative mb-[121px] ml-[29px] mr-[13px]">
					<img
						src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/9jysk62y_expires_30_days.png"} 
						className="w-[90px] h-[102px] ml-[76px] mr-[26px] object-fill"
					/>
					<img
						src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/g7x0ygua_expires_30_days.png"} 
						className="w-[101px] h-[101px] mr-[26px] object-fill"
					/>
					<img
						src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/cakq0hkq_expires_30_days.png"} 
						className="w-[72px] h-[101px] mr-[33px] object-fill"
					/>
					<img
						src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/q2505l7h_expires_30_days.png"} 
						className="w-[102px] h-[102px] mr-[26px] object-fill"
					/>
					<img
						src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/db5jfrl6_expires_30_days.png"} 
						className="flex-1 h-[104px] mr-[26px] object-fill"
					/>
					<img
						src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/x5sd7x90_expires_30_days.png"} 
						className="flex-1 h-[102px] mr-[17px] object-fill"
					/>
					<img
						src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/fv7nedxb_expires_30_days.png"} 
						className="flex-1 h-[108px] mr-[17px] object-fill"
					/>
					<img
						src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/g0w4b7ud_expires_30_days.png"} 
						className="w-[43px] h-[109px] object-fill"
					/>
					<img
						src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/ab2tmkbx_expires_30_days.png"} 
						className="w-[101px] h-[101px] absolute bottom-[1px] left-0 object-fill"
					/>
				</div>
				<div className="flex items-center self-stretch mb-[121px] ml-7">
					<img
						src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/88sc6z5b_expires_30_days.png"} 
						className="flex-1 h-[94px] mr-10 object-fill"
					/>
					<img
						src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/xgdr50qa_expires_30_days.png"} 
						className="flex-1 h-[94px] mr-10 object-fill"
					/>
					<img
						src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/5gbb5ezd_expires_30_days.png"} 
						className="flex-1 h-[94px] mr-[37px] object-fill"
					/>
					<img
						src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/zte4pqof_expires_30_days.png"} 
						className="flex-1 h-[100px] mr-[26px] object-fill"
					/>
					<img
						src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/coo9xjyy_expires_30_days.png"} 
						className="flex-1 h-[94px] mr-[37px] object-fill"
					/>
					<img
						src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/jeiaadu4_expires_30_days.png"} 
						className="flex-1 h-[94px] mr-[25px] object-fill"
					/>
					<img
						src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/zm8q101i_expires_30_days.png"} 
						className="flex-1 h-[94px] mr-[26px] object-fill"
					/>
					<img
						src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/20jj27in_expires_30_days.png"} 
						className="flex-1 h-[94px] mr-[26px] object-fill"
					/>
					<img
						src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/2tc04m8x_expires_30_days.png"} 
						className="w-[63px] h-[94px] mr-[26px] object-fill"
					/>
					<img
						src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/6dsjpjqt_expires_30_days.png"} 
						className="w-[79px] h-[95px] object-fill"
					/>
				</div>
				<div className="flex items-center self-stretch mb-[121px] mx-20 gap-7">
					<div className="flex flex-1 flex-col items-center bg-[#4B493333] py-[37px] rounded-[50px]">
						<img
							src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/mvkteytx_expires_30_days.png"} 
							className="w-[284px] h-[219px] mb-[21px] object-fill"
						/>
						<span className="text-white text-[22px] text-center w-[370px] mb-3.5" >
							{"Machine Learning Specialization\nCoursera"}
						</span>
						<button className="flex flex-col items-start text-left py-2.5 px-[35px] rounded-[30px] border-0" 
							style={{
								background: "linear-gradient(180deg, #4B4933, #E2E1D4, #FFFFFF)"
							}}
							onClick={()=>alert("Pressed!")}>
							<span className="text-white text-lg font-bold" >
								{"See More"}
							</span>
						</button>
					</div>
					<div className="flex flex-1 flex-col items-center bg-[#4B493333] py-[37px] rounded-[50px]">
						<img
							src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/dgb9qrzc_expires_30_days.png"} 
							className="w-[293px] h-[219px] mb-[21px] object-fill"
						/>
						<span className="text-white text-[22px] text-center w-[403px] mb-3.5" >
							{"Deep Learning for Computer Vision\nUdemy"}
						</span>
						<button className="flex flex-col items-start text-left py-2.5 px-[35px] rounded-[30px] border-0" 
							style={{
								background: "linear-gradient(180deg, #4B4933, #E2E1D4, #FFFFFF)"
							}}
							onClick={()=>alert("Pressed!")}>
							<span className="text-white text-lg font-bold" >
								{"See More"}
							</span>
						</button>
					</div>
				</div>
				<div className="flex flex-col self-stretch mb-[91px] gap-[17px]">
					<div className="self-stretch bg-black h-0.5">
					</div>
					<div className="self-stretch bg-black h-0.5">
					</div>
				</div>
				<div className="flex justify-between items-center self-stretch max-w-[1016px] mb-[91px] mx-auto">
					<span className="text-[#4B4933] text-[80px] w-[166px]" >
						{"Get in Touch"}
					</span>
					<div className="flex flex-col shrink-0 items-start">
						<div className="flex items-center mb-[27px] mr-[69px] gap-3">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/u52ja75w_expires_30_days.png"} 
								className="w-8 h-6 object-fill"
							/>
							<span className="text-[#4B4933] text-[25px]" >
								{"Email: sophia.bennett.dev@gmail.com"}
							</span>
						</div>
						<div className="bg-[#4B4933] w-[590px] h-[1px] mb-[21px]">
						</div>
						<div className="flex items-center mb-[25px] mr-10 gap-[11px]">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/ioj6jfol_expires_30_days.png"} 
								className="w-[33px] h-[33px] object-fill"
							/>
							<span className="text-[#4B4933] text-[25px]" >
								{"LinkedIn: linkedin.com/in/sophiabennett"}
							</span>
						</div>
						<div className="bg-[#4B4933] w-[590px] h-[1px] mb-[18px]">
						</div>
						<div className="flex items-center mb-[21px] mr-[82px] gap-1.5">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/y368cgdk_expires_30_days.png"} 
								className="w-[38px] h-[38px] object-fill"
							/>
							<span className="text-[#4B4933] text-[25px]" >
								{"Telepon/Whatsapp: +1 (415) 728-3942"}
							</span>
						</div>
						<div className="bg-[#4B4933] w-[590px] h-[1px] mb-5">
						</div>
						<div className="flex items-center mr-36 gap-[11px]">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/WcErwdz1Hp/6wjnhatp_expires_30_days.png"} 
								className="w-[33px] h-[33px] object-fill"
							/>
							<span className="text-[#4B4933] text-[25px]" >
								{"Instagram: @sophiabennett.dev"}
							</span>
						</div>
					</div>
				</div>
				<div className="flex flex-col self-stretch mb-[65px] gap-[17px]">
					<div className="self-stretch bg-black h-0.5">
					</div>
					<div className="self-stretch bg-black h-0.5">
					</div>
				</div>
				<div className="flex flex-col items-center self-stretch py-[25px]" 
					style={{
						background: "linear-gradient(180deg, #4B4933, #E2E1D4, #4B4933)"
					}}>
					<span className="text-[#4B4933] text-[19px]" >
						{"© 2026 Sophia Bennett"}
					</span>
				</div>
			</div>
		</div>
	)
}