import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const REAL_PICS_DIRS = [
  path.join(ROOT, "public", "real-pics"),
  path.join(ROOT, "public", "real pics"),
  path.join(ROOT, "public", "Real Pics"),
];

const IMAGE_EXT = /\.(jpe?g|png|webp|gif|avif)$/i;

const FALLBACKS = {
  home: {
    hero:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBSzdkYy3Q53NItkFV2dUJc6QeZlnjCoP79xbzBR8HcwG579XyPHCzNK2eyhk6VeKUMQzKJM9tLfiGh-d0jps46REx2V_uVfiVQa9Qp-0E71Hs_6nyD3F1NGLyzUJV9Y3yNWw0EFgJAEeCIStbAFyikPYDFbqfXLMs_Evfhu7BIia1WzdnBNeCcSETkauoT9-zFQTRyzOdRPY-EAIy7aPk62SNTThyS9LgWEJ-FryY3p7lze9j8hzR9t8od_Eeuor8I1EO8bFITwu4",
    residential:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAzbc7wyv50wnG0qr_kkbktkB8TRS5IJjEhl3i4h5f_REuJ515nHhv3IOJ6EDIkMDSO6D31x5ePbRSkLXFwvGde67tNDDFi8AwoFGiVIRhn0n8ob1mYiIBn5O41LKnsXyW1GhX-377HqfW1ELmrFcIqn_aXdqM8AVAHjtY7WqlHAPlZYLQdIbDCfyYbleZCZ17WN1HAUgpnde8cNEcrLh3TNCf7U5XZGo8P5GkTUg5H7l-ieiRzex72z0xsVP6TqzfW0iUKt1D9tG4",
    commercial:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCi36DVQyPtGztzm8gCK8HWrf1wfthihtn99P8b_dobzL4wGx0nkJOmksjSmkrsLqoJFmCAhmc1KBQoMZlp4nDalckFhOvjovzRmOAoWujnvFCyhx9nkiNVAGzMB4FSWNsFQdQXri8YoLyVg7QP3eVJCs8ihwaN4p3TmcTSR0-MQ8clSu-MnJrDEivdVPhFCVudRqmE66qNIeWdN8CX0uQkrgZzoIt7oTvdJAwbyNsPHI0je9lf0i64CrxQddBUC0QLgyiI6vR1ibY",
    spatialPlanning:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDDKRczxGjADJ4rAuEK3gm92HM6lvlskEUrJS6NI7iOC67Wwde0UuVD_qZOSsgw0pVPRhu-qxeYKdodfwyAq0Ke4rKlTIldJfhAunebROyq-r47fyfzg-tdQDKDPMPmKxVCPSXIMERZzjQG952UgBwa2RfiwFdMCquD2IieD77U1fKQklSYXoeU5DCRdLfi-W5ZVjaaOVu5BH19xhd99YkALjKw8pL7noJfGPUYK8zZRZ_UOpsEPo6rsdvUBetxPBvlcRESslXvl1U",
  },
  portfolio: {
    modernMinimalistLiving:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCEo5Z5SIiWQyFJLM59T-f0c7jS4yuNeOJb_FrdKUEqBqWrVavYVC7-ZcKCeN_j3AvAT_TZyt_ZKDBgvgWIXz-_V8wQZV617uurncIaLfb00IaQf7NBqtlun8buYyfYesYNrjRcV38Gyg0JdTPb9oRAxIn_7aXZRCE-vQZU5pFK_ais09tw15OVJEeTSPddYSu2PuidQDSCmigrReyI7wuv5DnqdxBsxkJldju3ZIjn2NwuG5fqKdVIj75jvrhfDYYFqXgklfTprQo",
    luxuryMasterBedroom:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDJ8tC8w8Z_eW7bwQT03io3_Pqn2CDLlaa-YLTGBvkYNisRWILchwAtn-n1OK2BBIMmr4fRlbbK3rYfua6hNG_GrytgPMovJBx2j4-Hq5Fkgpy3jOJyCQ96ywV04A7f622Cf-SvhL0lTnahdLW0lK5Q0D0FpAbqMMpVylVA0MaBcRnMlBUDZgW53yrZPwH3TNPLLrWKJ9u0SeCyd9jJp9P9G66YvXHmQYGmnivGH8wocW-VK7Mrd1fh3ZemtEODtC49FjjtcSJP374",
    contemporaryKitchen:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDkk7aRHIilc1BjI9j_nJ5hvpPu0_JDuq3uazZqI31DD8wKplz5y_ceZ4c4hEJE2LQpIp9JxHOikE3Fy_EctI9FdkN7sOxkB6756S5WCx4DiwVJKFqJipzeWHAaNTovYDTwbInvfQwowbfQk3ID8Op1bQCZoeMcjj1N_KQxuOfC5zZ1N2FIjFMuGBj23ScwJAFX7hCUS4dhUn9ycXHiUpPQkbSNO_dmIqgD0Nh0WmWOEM6N-uYANVcXRvRjolyuzff0rf_kfO61gBA",
    zenBathroomRetreat:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDlX-qSntecyH_z5R5-MIBPHaDs6jkfLZXUpkL6n1WSPfdtpsSC-Aod8_yglNwSl4yDjDoXNZRLNceK_aNSfKmLi80l8KUAKGNUWQp0N73x_K03_yO7R1VZovR3kdP3Y-V2N4woHh6yGKbd09Lg4CqfUf_URXlD9rNgpADezEx-iNDDccvWrTPax8zcdCY2PsDWnY-dgzmif25Z75W4Vz9SCI5BETDDsVMQMU996vIdt9E5Ag3yEt0bSyJWr99GQKk4qKwitKy1W2U",
    corporateExecutiveOffice:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDWMTSbDd4liKRCr7lkBQoZf6PNjuZAWaxYmSEs_JJqbb_jiMClF1LwSThDy-Z4h58FIZ-VZZwpt6AOqOLJdCk9Y86NC0c2ykBavgORuitsr_LChBr1eSs_1bGRc8IpkLHqgvX6dqhb0DecYlwe2FMdS-kTT4JdRoCyuFGdB7KyN8q243Nb2HXafW_mm4DjWkyAzdoFicI-j5BeIZUntXGj0ttsFLp-qJzALLHntVKisd0q1g615Nkbpmo3U3YGfjZ_mJev99bR5pE",
    boutiqueHotelLobby:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDqdP56Egd-yLRDIgR0dXuCEKhMyvN54Gh2yj5oXZv6macm844U14imUA68PuSJ9Ms5azLs7xqCk71ZqsFYlbIwxswiRf6DFkaIuxooS66i4rAXj5hDs7LLpMGRwfityetlvj4PQQG8bcYQDHaoLxmnXQCgq_DStB0hsWcV2cCmnG5y3UQDDZB-qIpOVF0YKHCCELbOQt2XJKVqj0dGmQQnYQQT-i8gqfJn3PWse3eCsUY_e3OAf3LPjXuh6DSnO5iae-FEmuq1eao",
    beforeLiving:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDD7Pfo6wYCLbqkCzXyCPD1w_w8DAv3hSHUswBU_F6e5ioyfg6fuBVRv7ReE6CwFbV6oVGk8EBVyACrOe-_wEGwVAH52YYoUeu5wTVgOhlXmC-r82EAX_725k63cioI8LH6Nw5-yXlnJLNwESCDGVbOFppTX-qp4uaDFaURC_Z6v4maOxuYa_wn-KzqdAhcDvVNggJxM9hcJxGRGsIVFVnJZ61OMJBfRhlhUxqxBBNIjU99kZsctYDkggNq4-LktoIQNuitngkI2_Q",
  },
  services: {
    residential:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuACPMygYnDC5KffcYuuXLEoj1cxCPdnlRJvPRyHLBGOYI0Yo3u6VWlnakdXE8C4ipBuTUDIsEbMrwqdCZUZJqxaQ1N9O_cIdLGtHExgGVjfB1ixASMG8-EHBcLqN-12B4nRvcmMruZFE7YRHhO4WRIVfuCarC2-C6fw2FKgKgtTJfV5upZDWxmlNs26YcP64zrIc_Z-yna9xYy57iayHivuNc5RFR7jKgoO_4PAR74y_UbEEVjKOa8IylDqFjYAsbWx0AujgtZtVmk",
    commercial:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDZExVduaeKkMbwnVvxeMmE1BfVEHlEwFf9bJxfeYXbdVhgdZdks_darsYkPiu0UkmW7xHTrOEase7RjBBfqbr2k9H3fjWV4JQy8Rfn2hRTjDFK6_G-k-gCkn2Pu5ayqMyYG9jbkswdAs666ZUKHbgSGUFAcB7gzeY7T1hCwIrBen779ePDZbErfTRFujS07Egjb4FzraBY9s9JCIch5L4aPoId0sRV35t5uLC2cLn4wlE-QlQgRjpSwkUK4ewj962PWbAsFcwMLXs",
    bespokeFurniture:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCKa5oQDnrpdYogh5CZOn_R0F4Jb_JuA0lusCT7PHVuah-_ngM6QdDmM8j8i3RfibTLRa31b76fNBFeOoXugvIdg9TeVShEOzTrz95MXg3YXY9bH1G3OhOQ_4fMAOIcLRZmdCXfxdrvsplqrkL3TIBj3CGLrU82uV2HFk1anHTqTsmGPAtmmLYuTSvBEbK04rU3LSJQ1cHHPYnO_GkS36YX0CvA6rfvF1aaDJe05evvWn1xKuECDoqfv8jUXG4zcP0cbuVAeKgJR10",
  },
  studio: {
    galleryPrimary:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCbAYvVXhbyo-9aIEzqoW4fi5KEVQEFKyNVci03S0HPntUMQX2FAUAYvupfMEU079gx5KbQh86ndxa6r-_LSVTxkqcGoI-vbWJ0SG6CjyP5lSXt0kzqzAp7ut-LRs1kkMoA7PeQqdazugaC3xZgRw31fDCliU1XY4rD-CURVV7CthJVwspoMrzEJm-Js5c1fMgrp2Zs3jzi9NMBHDHIAqLRnjGzYk_h_btr43kg4jxBpPsiYkcg5ZTkyP0jb63FVmDE1ewmlAQzeHs",
    gallerySecondary:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDC-KSEYBWXC97rVD6eY-OpEuSbsLdogsMIUO1829-z8QtyOgjyaVEoGFW52lurpgmUhlSNxXxRISeStuj-dpa7hkxKXB46yt2cSH4TmUX2VS8x8cY6PGaE4EcewvJ54LbnbbJ8T29qbKFwk7fr3eTJspAv-kuV5TcRH6j68rAuJm5HXVzymZdpylnklgsRIxL8tlkayuwRcWrJLvOD2qgXNGIBrTpnsoP4Ccvlnsj5MszF2ghb734bNXSxdllZHPMhQ0yV0G7-2zM",
    elenaMoretti:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBgiq0R2eYOkMGK1_1itATo07giftEgaYYfAYs3l8D2hEyt8IqvbPoLaSNJk2wP4m-tjVS6axnGEILkwAR50Oq5EL7L6kP3dy4i5AzTuIDURZi3cdWzQxFI7jyEfy-qUiBRtbIXY6Y6utizild5PeyFMpkodIKYMrik1QLEWofxlwoLqSned8HYnE1WLIkTmcwhKDHGVPB8aJsnO4KewKWgPfvWNlIFP-cOUwkg-Sgi8-AP-BRYynGHNMuHjgeXEPIwctjLavHV9z4",
    marcusThorne:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCLYWs9fNWCgZmhkEzz3hg63d4iV7dPgw-_cJZvAZpITjkwG8hZNSlexkTDlw-d9p0fJzZpqltB1ENnbZK6FmcyUc5Qo3becvaAcgyxVST1MCysysZR20yB4jzT6JZpOYE0xFSSUnsJaeiQb88kpa98kuZRp8nNC2IJ6a-K29IcR6CPHFA5NCXxoGY8LhyT-IHxFJeRXwBsHDqlv2LW94xztZGdSHuFNNxqIjmTSl_A990yEd0P5a9ikDwhoj5hHJvyNm3JHEIFuwA",
    sophieChen:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC-s8zSooeMnkA42vy18pFKzXV7d7ia6z6vWr29mokghKtZ1COesnL3AimKbfSDFJmzhiWVtQOXlYATT-ZYZyhgIKa6WQZ4N2ZppH9NmEWeYsRdhGsYxmAPSr1GwEPnCLwYPZYvDGz2sLPtV7cijzIjlYxNiPzdU3GP_KkPQ15KE5uRSPpYsF0qeUwSSlRXh7r7OGS79lLU38EQPKVjqvzDyJYV5dEIcBtFIOAzvITVBTyzrP3jtzxXCOmx_NG1fQ_e5lRdCKAtCq0",
    globalReach:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCWKvWhrU0fv_KJAIiNchKzhlEA6wvsi9qKE0fA_7FfRBDRNWoucGOg4bGimhwbwA8AdEX4m64lannupCGLEzhOixl8termgzLrxG9HSbZklT8Gl9_KfNWlIPLHirs-UnxrIkG7rEm8aRk0iAbuYCOQUI_eCKu9-Z0qMyqHr2Zm2jndyaEJjx0iGyCNZel-aAcNM5uEaXxyDcp_9L8m2vqnCx4iscEOBa_4ykPjM1jvcskEY5V1Tzn8KURSvBi6DWi7pcajoIwrI90",
  },
  journal: {
    featured:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBKG36Pl0Vi6SxIZFYVpdSZ1aKFlGYgYezyrNrfj6acBH3moZdRnAv-Bf0nDI7E3PPOZqpSbahvfLzMR7d7rNsrDrg8YM0gd6ipxr-3jTkYJ1F8mdIhMlo3koKr7rHfmj0n4-PckqnHEDEMwrxMTwvRKUOvx4qgei9kTr6NkvH0cXql_yFq6GANyxqUvnZpbHp-1coanfDqQcjiE9affvYH9iizJGUvRgineizhWvg6WpGnuK0_36Q1eMkertUD0lze76YSIvUJyQM",
    tactileMinimalism:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBVX5SXR2zFHvTIoJFNv5woXtZtKpvAvqahKJFxywE-m_KWjW0Ivu0k3bJ6JQ2OUpHI3KKsaOA370LLrlHJvT62CYuFH-aRwgBmfX4IiHA_zofEEUv3KaE0DjmAVp0pjWuNl_BiTwJT6UvQ3OdU9HuQXXV9vO_IP9T1tAJuRBfSt1t3T9xRFNS73kJe3aofeBLblyd-sPlvITl0OJCot7Dl75ljRkb1JuoYt2zq0G-cS8wqIvxv73Vx_-mNLQUNvN813quCUaL1QuY",
    psychologyOfLight:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB0PUHnMQEedBtxV9SxRCMMOovZdpxqbQO5kB0AaHf0gDxstuSwG0ReTnwNxBhi1UqB5jWb4jMRSk8CjgFzYop9NC1Lb6bkQh8XKlGqYaquSS7x6GCsjOO4A5ZJ4Rr8dSBVKW37JWh6-jQYkblB1scxSWCMXu7fC9ylb-KcqV2jjZqLfhL5R3nvraRWjtBfAOBArf3fH4oWiMT2eyGlh0q_FLcjfL9xNP1m3g3H5uojfu83CqV2c4tqkU4ZRATCzDqPlEFYNHzgdus",
    monolithicKitchens:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDsBTosDBIBUfc0P-co-ll3s89q9wvbtHWXCeAns0KLBMj0_7_HHYWTV9j8hZP7W3Y0K1QMr3ZP-T5k9MjnhtHCVfotttFQ_PZ6_zqDMmx2zAP7tgfuP1Z8jj8tEafYYoQ0GJ9eEXB4UXKlgQ_i9V6__8vFO_d-1CH6__g78VwZ9RVVU5MdinvEQZLvekyvNnmUXf1GBnVVN8F0PpWyn6yMNiYmM1xzp0WQew0GbpAoBVFV5Jdr_4MOG5qyJ6esLP0WTfN64rP1Glc",
    materialsOfEarth:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDlX-qSntecyH_z5R5-MIBPHaDs6jkfLZXUpkL6n1WSPfdtpsSC-Aod8_yglNwSl4yDjDoXNZRLNceK_aNSfKmLi80l8KUAKGNUWQp0N73x_K03_yO7R1VZovR3kdP3Y-V2N4woHh6yGKbd09Lg4CqfUf_URXlD9rNgpADezEx-iNDDccvWrTPax8zcdCY2PsDWnY-dgzmif25Z75W4Vz9SCI5BETDDsVMQMU996vIdt9E5Ag3yEt0bSyJWr99GQKk4qKwitKy1W2U",
  },
  contact: {
    hero:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAey2CEac5RkSr1BVBY-nmf-F-ztpcZ9IIMom_Kw6PxDhaAlRgnqg_9xGtNqxR9sNPkYWgdsQUlqubrQr8oL-nBXrC5KI9xqEACx43SCGexyG5Ge41auq4tN7CxgjF05nNv2XdFHPPiuHlDdLttJ9bWHOG4bYaFBv1C-1j4NSztJeXDMisd8txag4VGS1AAw79CKIappzKhoTk00FWcrAfiqZ22IrI-hUuhdP6lsH8pN_mrbdnBMrReZlp8rGcSwM--gYlHEVfYbRM",
    detailLinen:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBLXHbaU3V906YXBzaTGsS_9MBOkI85PEZZ-jm4X78RjdvTo9j7xT3tyahZoSORoSSZJ2jfO8iK-i-WgQzNhvYMscH1wfIteAtrsFvqLfJcVp74pXwO6J-L7lChDw58Ou1Ao-OlDgHHYbhf2nNtFPLNN9qjmKm2EGgIaEIoCmXlR5pNnEiz1tEaKp3b1OTCUYP3py25_JgKZOn1Fx6m--4wbVOBMeEZzRyIZLQvfal7-7XkO2bjno7pWqG_rbCFd5u7wYvhwof6MSw",
    detailChair:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDVxnz8M1tWSUUP8O2fJXzkwWhYwNTcs6rZJZnvC-8PQTiCs6OwlwrjVUKrcFC7PdN5fUX7LhS1eIyJloObnSRvtQzuEoD-dS3DVMEsGDz5yVY2DXH7SjuxALXuXfnZ2B8owOHgQeS4kq_vlnaONhtmmU6_XiW7p9ZC79u5Z9c_8TJHw7NE5uwaslRYF0MRbS_W69m6qLKmHmH9Dw6DyfD04iHtsLg31aXUQypJ-9ZaIUReRSn79OW-Jg2a8q9dEUU3877ecyFaQ8M",
  },
  testimonials: {
    alexandraChen:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBgiq0R2eYOkMGK1_1itATo07giftEgaYYfAYs3l8D2hEyt8IqvbPoLaSNJk2wP4m-tjVS6axnGEILkwAR50Oq5EL7L6kP3dy4i5AzTuIDURZi3cdWzQxFI7jyEfy-qUiBRtbIXY6Y6utizild5PeyFMpkodIKYMrik1QLEWofxlwoLqSned8HYnE1WLIkTmcwhKDHGVPB8aJsnO4KewKWgPfvWNlIFP-cOUwkg-Sgi8-AP-BRYynGHNMuHjgeXEPIwctjLavHV9z4",
    jamesMorrison:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCLYWs9fNWCgZmhkEzz3hg63d4iV7dPgw-_cJZvAZpITjkwG8hZNSlexkTDlw-d9p0fJzZpqltB1ENnbZK6FmcyUc5Qo3becvaAcgyxVST1MCysysZR20yB4jzT6JZpOYE0xFSSUnsJaeiQb88kpa98kuZRp8nNC2IJ6a-K29IcR6CPHFA5NCXxoGY8LhyT-IHxFJeRXwBsHDqlv2LW94xztZGdSHuFNNxqIjmTSl_A990yEd0P5a9ikDwhoj5hHJvyNm3JHEIFuwA",
    sophieLaurent:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC-s8zSooeMnkA42vy18pFKzXV7d7ia6z6vWr29mokghKtZ1COesnL3AimKbfSDFJmzhiWVtQOXlYATT-ZYZyhgIKa6WQZ4N2ZppH9NmEWeYsRdhGsYxmAPSr1GwEPnCLwYPZYvDGz2sLPtV7cijzIjlYxNiPzdU3GP_KkPQ15KE5uRSPpYsF0qeUwSSlRXh7r7OGS79lLU38EQPKVjqvzDyJYV5dEIcBtFIOAzvITVBTyzrP3jtzxXCOmx_NG1fQ_e5lRdCKAtCq0",
  },
};

/** Preferred exact filenames (drop photos into public/real-pics with these names). */
const EXACT_NAMES = {
  "home.hero": ["hero.jpg", "01-hero.jpg", "home-hero.jpg"],
  "home.residential": ["residential.jpg", "living-room.jpg", "living.jpg"],
  "home.commercial": ["commercial.jpg", "office.jpg", "corporate.jpg"],
  "home.spatialPlanning": [
    "spatial-planning.jpg",
    "planning.jpg",
    "blueprint.jpg",
  ],
  "portfolio.modernMinimalistLiving": [
    "portfolio-living.jpg",
    "living-modern.jpg",
    "minimalist-living.jpg",
  ],
  "portfolio.luxuryMasterBedroom": [
    "portfolio-bedroom.jpg",
    "master-bedroom.jpg",
    "bedroom.jpg",
  ],
  "portfolio.contemporaryKitchen": [
    "portfolio-kitchen.jpg",
    "kitchen.jpg",
    "contemporary-kitchen.jpg",
  ],
  "portfolio.zenBathroomRetreat": [
    "portfolio-bathroom.jpg",
    "bathroom.jpg",
    "spa-bathroom.jpg",
  ],
  "portfolio.corporateExecutiveOffice": [
    "portfolio-office.jpg",
    "executive-office.jpg",
    "office-interior.jpg",
  ],
  "portfolio.boutiqueHotelLobby": [
    "portfolio-hotel.jpg",
    "hotel-lobby.jpg",
    "lobby.jpg",
  ],
  "portfolio.beforeLiving": [
    "before-living.jpg",
    "portfolio-before.jpg",
    "before.jpg",
  ],
  "services.residential": ["services-residential.jpg"],
  "services.commercial": ["services-commercial.jpg"],
  "services.bespokeFurniture": [
    "services-furniture.jpg",
    "bespoke-furniture.jpg",
    "furniture.jpg",
  ],
  "studio.galleryPrimary": ["studio-1.jpg", "studio-gallery-1.jpg"],
  "studio.gallerySecondary": ["studio-2.jpg", "studio-gallery-2.jpg"],
  "studio.elenaMoretti": ["team-elena.jpg", "elena.jpg"],
  "studio.marcusThorne": ["team-marcus.jpg", "marcus.jpg"],
  "studio.sophieChen": ["team-sophie.jpg", "sophie.jpg"],
  "studio.globalReach": ["studio-global.jpg", "global.jpg", "city.jpg"],
  "journal.featured": ["journal-featured.jpg", "journal-hero.jpg"],
  "journal.tactileMinimalism": ["journal-tactile.jpg"],
  "journal.psychologyOfLight": ["journal-light.jpg"],
  "journal.monolithicKitchens": ["journal-kitchen.jpg"],
  "journal.materialsOfEarth": ["journal-materials.jpg", "journal-bath.jpg"],
  "contact.hero": ["contact-hero.jpg", "contact.jpg"],
  "contact.detailLinen": ["contact-detail-1.jpg", "linen.jpg"],
  "contact.detailChair": ["contact-detail-2.jpg", "chair.jpg"],
  "testimonials.alexandraChen": ["testimonial-1.jpg", "client-1.jpg"],
  "testimonials.jamesMorrison": ["testimonial-2.jpg", "client-2.jpg"],
  "testimonials.sophieLaurent": ["testimonial-3.jpg", "client-3.jpg"],
};

const KEYWORD_RULES = {
  "home.hero": ["hero", "home", "banner", "main"],
  "home.residential": ["residential", "living", "lounge", "apartment"],
  "home.commercial": ["commercial", "office", "corporate", "workspace"],
  "home.spatialPlanning": ["planning", "spatial", "blueprint", "layout"],
  "portfolio.modernMinimalistLiving": [
    "minimal",
    "living",
    "lounge",
    "nordic",
    "modern",
  ],
  "portfolio.luxuryMasterBedroom": ["bedroom", "master", "suite"],
  "portfolio.contemporaryKitchen": ["kitchen", "culinary"],
  "portfolio.zenBathroomRetreat": ["bathroom", "bath", "spa", "zen"],
  "portfolio.corporateExecutiveOffice": [
    "executive",
    "office",
    "corporate",
    "obsidian",
  ],
  "portfolio.boutiqueHotelLobby": ["hotel", "lobby", "hospitality", "wellness"],
  "portfolio.beforeLiving": ["before", "renovation", "raw"],
  "services.residential": ["service-residential", "services-residential"],
  "services.commercial": ["service-commercial", "services-commercial"],
  "services.bespokeFurniture": [
    "furniture",
    "bespoke",
    "craft",
    "wood",
    "walnut",
  ],
  "studio.galleryPrimary": ["studio-1", "gallery-1", "concrete", "interior-wide"],
  "studio.gallerySecondary": [
    "studio-2",
    "gallery-2",
    "texture",
    "material",
    "marble",
  ],
  "studio.elenaMoretti": ["elena", "designer-1", "team-1", "principal"],
  "studio.marcusThorne": ["marcus", "architect", "team-2", "designer-2"],
  "studio.sophieChen": ["sophie", "materials", "team-3", "designer-3"],
  "studio.globalReach": ["global", "city", "aerial", "skyline"],
  "journal.featured": ["journal-featured", "featured", "milan", "void"],
  "journal.tactileMinimalism": ["tactile", "minimalism", "chair", "boucle"],
  "journal.psychologyOfLight": ["light", "shadow", "column"],
  "journal.monolithicKitchens": ["monolithic", "kitchen-black"],
  "journal.materialsOfEarth": ["materials", "earth", "stone"],
  "contact.hero": ["contact", "inquiry", "form"],
  "contact.detailLinen": ["linen", "curtain", "fabric"],
  "contact.detailChair": ["chair", "leather", "detail-2"],
  "testimonials.alexandraChen": ["testimonial-1", "client-1", "alexandra"],
  "testimonials.jamesMorrison": ["testimonial-2", "client-2", "james"],
  "testimonials.sophieLaurent": ["testimonial-3", "client-3", "sophie"],
};

function findRealPicsDir() {
  for (const dir of REAL_PICS_DIRS) {
    if (fs.existsSync(dir) && fs.statSync(dir).isDirectory()) {
      return dir;
    }
  }
  const canonical = REAL_PICS_DIRS[0];
  fs.mkdirSync(canonical, { recursive: true });
  return canonical;
}

function listImages(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => IMAGE_EXT.test(name))
    .map((name) => ({
      name,
      lower: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      path: `/real-pics/${name.split("/").map(encodeURIComponent).join("/")}`,
    }));
}

function scoreFile(file, keywords) {
  let score = 0;
  for (const keyword of keywords) {
    if (file.lower.includes(keyword)) score += 10;
  }
  return score;
}

function resolveImage(key, files, publicBase, used) {
  const exactList = EXACT_NAMES[key] ?? [];
  for (const exact of exactList) {
    const hit = files.find((f) => f.name.toLowerCase() === exact.toLowerCase());
    if (hit && !used.has(hit.name)) {
      used.add(hit.name);
      return hit.path;
    }
  }

  const keywords = KEYWORD_RULES[key] ?? [];
  const ranked = files
    .filter((f) => !used.has(f.name))
    .map((f) => ({ file: f, score: scoreFile(f, keywords) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  if (ranked[0]) {
    used.add(ranked[0].file.name);
    return ranked[0].file.path;
  }

  if (files.length > 0) {
    const remaining = files.filter((f) => !used.has(f.name));
    if (remaining.length > 0) {
      const pick = remaining[0];
      used.add(pick.name);
      return pick.path;
    }
  }

  const [group, field] = key.split(".");
  return FALLBACKS[group]?.[field] ?? "";
}

function buildSiteImages(files) {
  const used = new Set();
  const keys = Object.keys(EXACT_NAMES);
  const result = JSON.parse(JSON.stringify(FALLBACKS));

  for (const key of keys) {
    const [group, field] = key.split(".");
    result[group][field] = resolveImage(key, files, "/real-pics", used);
  }

  return result;
}

function emitTypeScript(siteImages, sourceDir, fileCount) {
  const outPath = path.join(ROOT, "src", "lib", "site-images.ts");
  const header = `/** Auto-generated from ${sourceDir.replace(/\\/g, "/")} (${fileCount} image(s)). Run: npm run images */\n`;
  const body = `export const siteImages = ${JSON.stringify(siteImages, null, 2)} as const;\n\nexport const realPicsSource = ${JSON.stringify(sourceDir.replace(/\\/g, "/"))};\n`;
  fs.writeFileSync(outPath, header + body, "utf8");
}

const sourceDir = findRealPicsDir();
const files = listImages(sourceDir);

if (files.length === 0) {
  console.warn(
    "[images] No files in public/real-pics yet — using fallback URLs. Add your photos to public/real-pics/ and run npm run images"
  );
} else {
  console.log(`[images] Mapped ${files.length} file(s) from ${sourceDir}`);
  for (const f of files) console.log(`  - ${f.name}`);
}

const siteImages = buildSiteImages(files);
emitTypeScript(siteImages, sourceDir, files.length);
