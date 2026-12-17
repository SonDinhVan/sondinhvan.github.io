export interface Publication {
  tag: string;
  authors: string;
  title: string;
  venue: string;
  /** Verified open-access copy only. */
  href?: string;
}

export const journals: Publication[] = [
  { tag: 'IEEE TWC ’26', authors: 'Son Dinh-Van, Phuong Nam Tran, and M. D. Higgins', title: 'Near-optimal reconfigurable intelligent surface configuration: Blind beamforming with sensing', venue: 'IEEE Transactions on Wireless Communications, vol. 25, pp. 22572–22587, August 2026.', href: 'https://arxiv.org/abs/2511.05132' },
  { tag: 'IEEE OJ-ITS ’26', authors: 'Zhanle Zhao, Son Dinh-Van, Yuen Kwan Mo, Siddartha Khastgir, and Matthew D. Higgins', title: 'Toward safe and energy-efficient 5G NR V2X communications in rural environments', venue: 'IEEE Open Journal of Intelligent Transportation Systems, vol. 7, pp. 746–758, March 2026.', href: 'https://wrap.warwick.ac.uk/198852/' },
  { tag: 'IEEE TMLCN ’25', authors: 'Son Dinh-Van, V. L. Nguyen, B. B. Cebecioglu, A. Masaracchia, and M. D. Higgins', title: 'Reinforcement learning with selective exploration for interference management in mmWave networks', venue: 'IEEE Transactions on Machine Learning in Communications and Networking, vol. 3, pp. 280–295, February 2025.', href: 'https://wrap.warwick.ac.uk/189574/' },
  { tag: 'IEEE OJ-COMS ’24', authors: 'Son Dinh-Van, H. Q. Ngo, S. L. Cotton, Y. K. Mo, and M. D. Higgins', title: 'Distributed massive MIMO for wireless power transfer in the industrial Internet of Things', venue: 'IEEE Open Journal of the Communications Society, vol. 5, pp. 7160–7175, November 2024.', href: 'https://wrap.warwick.ac.uk/188399/' },
  { tag: 'IEEE Access ’24', authors: 'B. B. Cebecioglu, Y. K. Mo, Son Dinh-Van, A. Evans, D. Mi, M. D. Higgins, R. Abozariba, and A. Aneiba', title: 'Experimental analysis of 5G NR for indoor industrial environments', venue: 'IEEE Access, vol. 12, pp. 89310–89321, June 2024.', href: 'https://wrap.warwick.ac.uk/186604/' },
  { tag: 'IEEE TIFS ’23', authors: 'Son Dinh-Van, T. M. Hoang, B. B. Cebecioglu, D. S. Fowler, Y. K. Mo, and M. D. Higgins', title: 'A defensive strategy against beam training attack in 5G mmWave networks for manufacturing', venue: 'IEEE Transactions on Information Forensics and Security, vol. 18, pp. 2204–2217, April 2023.', href: 'https://wrap.warwick.ac.uk/175287/' },
  { tag: 'IEEE OJ-IES ’23', authors: 'D. S. Fowler, Y. K. Mo, A. Evans, Son Dinh-Van, B. Ahmad, M. D. Higgins, and C. Maple', title: 'A 5G automated-guided vehicle SME testbed for resilient future factories', venue: 'IEEE Open Journal of the Industrial Electronics Society, vol. 4, pp. 242–258, June 2023.', href: 'https://wrap.warwick.ac.uk/177098/' },
  { tag: 'IEEE IoT-J ’22', authors: 'Son Dinh-Van, T. M. Hoang, R. Trestian, and H. X. Nguyen', title: 'Unsupervised deep-learning-based reconfigurable intelligent surface-aided broadcasting communications in industrial IoTs', venue: 'IEEE Internet of Things Journal, vol. 9, no. 19, pp. 19515–19528, October 2022.', href: 'https://wrap.warwick.ac.uk/165953/' },
  { tag: 'IEEE IoT-J ’22', authors: 'T. M. Hoang, Son Dinh-Van, B. Barn, R. Trestian, and H. X. Nguyen', title: 'RIS-aided smart manufacturing: information transmission and machine health monitoring', venue: 'IEEE Internet of Things Journal, vol. 9, no. 22, pp. 22930–22943, November 2022.', href: 'https://wrap.warwick.ac.uk/166614/' },
  { tag: 'IEEE Access ’22', authors: 'B. B. Cebecioglu, Y. K. Mo, Son Dinh-Van, D. S. Fowler, A. Evans, A. Sivanathan, E. Kampert, B. Ahmad, and M. D. Higgins', title: 'Sub-6 GHz channel modelling and evaluation in indoor industrial environments', venue: 'IEEE Access, vol. 10, pp. 127742–127753, December 2022.', href: 'https://wrap.warwick.ac.uk/171830/' },
  { tag: 'IEEE TCOM ’20', authors: 'Son Dinh-Van, H. Q. Ngo, and S. L. Cotton', title: 'Wireless powered wearables using distributed massive MIMO', venue: 'IEEE Transactions on Communications, vol. 68, no. 4, pp. 2156–2172, April 2020.', href: 'https://pure.qub.ac.uk/en/publications/wireless-powered-wearables-using-distributed-massive-mimo/' },
  { tag: 'IEEE JBHI ’18', authors: 'Son Dinh-Van, S. L. Cotton, and D. B. Smith', title: 'Channel deviation-based power control in body area networks', venue: 'IEEE Journal of Biomedical and Health Informatics, vol. 22, no. 3, pp. 785–798, May 2018.', href: 'https://pure.qub.ac.uk/en/publications/channel-deviation-based-power-control-in-body-area-networks/' },
  { tag: 'Springer WPC ’18', authors: 'Son Dinh-Van, V.-D. Nguyen, and O.-S. Shin', title: 'Interference-aware transmission for D2D communications in a cellular network', venue: 'Wireless Personal Communications, vol. 98, pp. 1489–1503, January 2018.' },
  { tag: 'Wiley ETT ’17', authors: 'Son Dinh-Van, Y. Shin, and O.-S. Shin', title: 'Resource allocation and power control based on user grouping for underlay device-to-device communications in cellular networks', venue: 'Transactions on Emerging Telecommunications Technologies, vol. 28, no. 1, e2920, January 2017.' },
];

export const conferences: Publication[] = [
  { tag: 'IEEE GLOBECOM ’26', authors: 'Xinjie Luo, Son Dinh-Van, Zhanle Zhao, Mohd Saif Ali Khan, and Matthew D. Higgins', title: 'Directivity upper bound and its attainability for cavity-backed dynamic metasurface antennas', venue: 'Accepted for the 2026 IEEE GLOBECOM Workshops, Workshop on Reconfigurable Multi-Functional Intelligent and Holographic Surfaces for 6G.' },
  { tag: 'IEEE GLOBECOM ’26', authors: 'Mohd Saif Ali Khan, Son Dinh-Van, Zhanle Zhao, Xinjie Luo, and Matthew D. Higgins', title: 'Wideband channel estimation for dynamic metasurface antennas with coupling mismatch', venue: 'Accepted for the 2026 IEEE GLOBECOM Workshops, Workshop on Wavefront Engineering and Shaping for 6G Wireless Systems (WAVE6G 2026).' },
  { tag: 'IEEE ICC ’26', authors: 'Son Dinh-Van, Phuong Nam Tran, and Matthew D. Higgins', title: 'Blind beamforming for reconfigurable intelligent surfaces via quadratic modeling', venue: 'IEEE International Conference on Communications Workshop, Glasgow, U.K., 2026.', href: 'https://wrap.warwick.ac.uk/199329/' },
  { tag: 'IEEE MECOM ’24', authors: 'B. B. Cebecioglu, D. Mi, R. Abozariba, A. Aneiba, Son Dinh-Van, M. D. Higgins, Z. Wang, and L. Zhang', title: 'Fountain codes based rapid wireless data offloading strategy for CAV', venue: '2024 IEEE Middle East Conference on Communications and Networking (MECOM), Abu Dhabi, 2024, pp. 380–385.' },
  { tag: 'IEEE WCNC ’24', authors: 'Son Dinh-Van, M. D. Higgins, and H. X. Nguyen', title: 'Joint beamforming design for distributed RIS-aided broadcast communications with deep learning', venue: '2024 IEEE Wireless Communications and Networking Conference (WCNC), Dubai, April 2024, pp. 1–6.', href: 'https://wrap.warwick.ac.uk/185905/' },
  { tag: 'IEEE ICIT ’24', authors: 'Son Dinh-Van, Y. K. Mo, J. Zidan, D. S. Fowler, A. Evans, M. D. Higgins, and V. C. Trinh', title: 'Rapid beam training at terahertz frequency with contextual multi-armed bandit learning', venue: '2024 IEEE International Conference on Industrial Technology (ICIT), Bristol, March 2024, pp. 1–7.', href: 'https://wrap.warwick.ac.uk/185907/' },
  { tag: 'IEEE PIMRC ’16', authors: 'Son Dinh-Van, S. L. Cotton, and D. B. Smith', title: 'A transmit power control scheme for body area networks used in ambient assisted living', venue: '2016 IEEE International Symposium on Personal, Indoor, and Mobile Radio Communications (PIMRC), Valencia, September 2016, pp. 1–6.' },
  { tag: 'IEEE WCNC ’15', authors: 'V.-D. Nguyen, Son Dinh-Van, and O.-S. Shin', title: 'Opportunistic relaying with wireless energy harvesting in a cognitive radio system', venue: '2015 IEEE Wireless Communications and Networking Conference (WCNC), New Orleans, March 2015, pp. 87–92.' },
  { tag: 'IEEE CCNC ’14', authors: 'Son Dinh-Van, Q. Duong, and O.-S. Shin', title: 'User grouping for device-to-device communications underlaying cellular networks', venue: '2014 IEEE Consumer Communications and Networking Conference (CCNC), Las Vegas, January 2014, pp. 563–568.' },
  { tag: 'ICUFN ’14', authors: 'V.-D. Nguyen, Son Dinh-Van, Y. Shin, W. C. Lee, and O.-S. Shin', title: 'The problem of pilot contamination reduction in massive MIMO for physical channel models', venue: '2014 International Conference on Ubiquitous and Future Networks (ICUFN), Shanghai, 2014, pp. 378–382.' },
  { tag: 'ICTC ’13', authors: 'Son Dinh-Van, Q. Duong, and O.-S. Shin', title: 'Grouped device-to-device communication underlaying cellular networks', venue: '2013 International Conference on ICT Convergence (ICTC), Jeju, October 2013, pp. 36–37.' },
];

const all = [...journals, ...conferences];

/** Look up a publication by its exact title, so every page uses identical wording, tag and link. */
export function byTitle(title: string): Publication {
  const found = all.find((p) => p.title === title);
  if (!found) throw new Error(`Unknown publication: ${title}`);
  return found;
}
