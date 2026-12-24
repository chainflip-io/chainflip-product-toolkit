export const HEARTBEAT_BLOCK_INTERVAL = 150; // interval between heartbeats sent by nodes. Configurable on the state chain
export const CHAINFLIP_SS58_PREFIX = 2112;
export const POLKADOT_SS58_PREFIX = 0;
export const CHAINFLIP_BLOCK_TIME_SECONDS = 6;
export const CHAINFLIP_BLOCKS_PER_YEAR = 5256000;

export const chainflipLinks = {
  website: 'https://chainflip.io',
  discord: 'https://discord.gg/chainflip-community',
  twitter: 'https://twitter.com/chainflip',
  telegram: 'https://t.me/chainflip_io_chat',
  blog: 'https://blog.chainflip.io',
  docs: 'https://docs.chainflip.io',
};

export const chainflipCommunityLinks = {
  discord: 'https://discord.gg/chainflip-community',
  twitter: 'https://twitter.com/chainflip',
  telegram: 'https://t.me/chainflip_io_chat',
};

type AccountAliasMap = {
  [account: string]: { name: string; twitter: string | null };
};

export const smartContractAliasMap = {
  '0xce16f69375520ab01377ce7b88f5ba8c48f8d666': 'Squid',
  '0xd99ac0681b904991169a4f398b9043781adbe0c3': 'Symbiosis',
};

export const brokerAliasMap: AccountAliasMap = {
  cFPF5ckNqZLDJPQ46TLziGD88nzkpcmx4rW8hSRX7nJMfFLRU: {
    name: '7.Exchange',
    twitter: '@7exchangeDeFi',
  },
  cFNoff1DeVqMhAM53DqQK3KJWuh7QaAthHv8uYU5aMchwaCGo: { name: 'Aetheria', twitter: '@Aetheria_App' },
  cFJXSB95JsKkD7d1Brry8WxGDhGvarE9zgkdUP2Zdor4uFtKP: {
    name: 'Allblu',
    twitter: null,
  },
  cFMbRyKPPQCUFUnkro1fTXpjgezXCR85H1dUT16D4eWWiU8bw: { name: 'Asgardex', twitter: '@asgardex' },
  cFNDRBnuiDk9eUCFqwno6iubBTesGcfhDGq8CkoKgonjsFCgX: { name: 'Asgardex', twitter: '@asgardex' },
  cFNdyY1j7jKqgJPLg6UH1aaA4N3s9S52Zyxo8nATYxkovtHUr: { name: 'Babylon', twitter: '@bAPElon' },
  cFNXP6GCSVcHAWfoEBsWTQAXQs3nCxnw8EsSxz6KAernHRpAf: {
    name: 'Binance Web3 Wallet',
    twitter: '@BinanceWallet',
  },
  cFL5wdCvCpPn7iKTgBCAbaxTv7VZjZ1sgeuWtjn4ST8t7AYBG: { name: 'BiorLabs', twitter: '@BiorLabs' },
  cFJsX7ECMDciU1Ce6VTmNz5TwgkiTMC3j9XVqmbf3eaxSyjXs: { name: 'BitArch', twitter: '@Bit_Arch' },
  cFPDEjR88FyRi7V5NDatoMAyMCczgiyoXwiJA4LZLrR7e6RW4: {
    name: 'Bitget',
    twitter: '@BitgetWallet',
  },
  cFN1AfNQBEBCkuNAV37WWw34bCAdiW5e5sHTY4LaaRWiBSh7B: {
    name: 'BlockSwap',
    twitter: '@BlockswapBot',
  },
  cFJZVRaybb2PBwxTiAiRLiQfHY4KPB3RpJK22Q7Fhqk979aCH: {
    name: 'Broker as a Service',
    twitter: '@chainflipbaas',
  },
  cFKe4xhoVd783CUTYNxMua4eVE3pSDnbvjLXVRpeq2qC9bSZi: {
    name: 'Cake Wallet',
    twitter: '@cakewallet',
  },
  cFJu3ygud5dPFaZnXKhUkDJ23xdVi4ixgMjxrM5t5y1fYhKFB: {
    name: 'Cake Wallet',
    twitter: '@cakewallet',
  },
  cFL4UcJHwnzgkQM5ADZqFnCHYzvtHgv4rREHV3hvhrLhJEAq3: {
    name: 'Chainflip Quick Swap',
    twitter: null,
  },
  cFLRQDfEdmnv6d2XfHJNRBQHi4fruPMReLSfvB8WWD2ENbqj7: {
    name: 'Chainflip Swapping',
    twitter: '@Chainflip',
  },
  cFLTrurprjV8jTV1yXop6Px8bG1hk4JKV6rgvQJU9nkneDYwg: {
    name: 'CoolWallet',
    twitter: '@coolwallet',
  },
  cFKF4BktauSinuji79L8LurJr18DtDfPptAa6SK3ouy7DEidm: {
    name: 'CrossEarn',
    twitter: null,
  },
  cFLdjxFLht55wU1TN4SPWYbXLYicuwFscTAtEchCJsS86De1B: {
    name: 'depouch',
    twitter: '@depouch',
  },
  cFNddmecxrTKfytLwV3s7KpBjmsvFAX8xUnrXfnvd4yqtr4vC: {
    name: 'Dexifier',
    twitter: '@DexifierX',
  },
  cFKCm1mNBmVH2Lwyp2NTzPa1JNs4KYt19pX3yjbTy7GdCr3aB: {
    name: 'Dexifier',
    twitter: '@DexifierX',
  },
  cFN2adJMj49HPc8kUbrMunf7SSmrg6v77kTgZXgGFjtS9YyGB: {
    name: 'Dexifier',
    twitter: '@DexifierX',
  },
  cFKYhAZR1ycHnXLC1PVttiAMVRK489rKhfRXPA4v9yG4WdzqP: {
    name: 'El Dorado',
    twitter: '@eldorado_market',
  },
  cFJFanfys1ue9nnbq6srcd9o9w2pWWyqfG9R1rXu8shJBKBQn: {
    name: 'EldoSwap',
    twitter: null,
  },
  cFJqePDYKKvY3DmtTAdf53YYsSgcNb7bhcdhqcZL1zVwqo1Sm: {
    name: 'Ellipal Wallet',
    twitter: '@ELLIPAL',
  },
  cFMFYF1kEewNjc96cbfZtK2GRYteankHkFhYT1i6651JA7aMJ: {
    name: 'Ellipal Wallet',
    twitter: '@ELLIPAL',
  },
  cFLRYNHSDPYUAsPW2PL1GBVLkB4YZKQNjxyb5xTHCd6Fcx2Lv: { name: 'Evolrex', twitter: null },
  cFNdvoAPed5iA5u8X7RoUK58zYcg5mPL2EM7BMoQBSVxwMjLL: {
    name: 'FortunaSwap',
    twitter: '@fortunaswapdex',
  },
  cFNDSNTJMRwL773EzoCLn3n2kFSvBHMhEoHDKaHdkDWUa6XVD: {
    name: 'Gem Wallet',
    twitter: '@GemWalletApp',
  },
  cFKKjjRR8fjJT5gddESWRt6t7x3rcaU2fuEfsdybZ7zucuuer: {
    name: 'Gem Wallet',
    twitter: '@GemWalletApp',
  },
  cFM5vZK5pb726fs1kPmhFt66NwhfCYY6wcPEEjRd8QtTwEgyv: { name: 'Glide', twitter: null },
  cFMp2CxTTQFvcPVo7bGTE6rH1wsfVYupk64B29QYxQQwCURay: {
    name: 'Highway',
    twitter: '@hway_protocol',
  },
  cFJWWedhJmnsk3P9jEmCfbmgmg62ZpA7LT5WCpwLXEzXuRuc3: {
    name: 'HoudiniSwap',
    twitter: '@HoudiniSwap',
  },
  cFKPUpqYbHPbT4NqTtpvRUdNQX3g5i3YzDC1hYrCnL4ViZkXg: { name: 'Howl', twitter: '@howldotfi' },
  cFMjbSKgEiUacx4pqmSMVajksRf2Vhvefm4Lc5dwJxKA6DW3E: {
    name: 'InstaSwap',
    twitter: '@instaswap_io',
  },
  cFJpiCj7FXSdhvM61J1NgMKeZr9cm3WfUWSahKAfSwgL4oZpW: {
    name: 'InstaSwap',
    twitter: '@instaswap_io',
  },
  cFNrE4fpkiXck6kM2PXVsu5LzL7yJ5EtTrPwW8dcbjmKLMf3D: {
    name: 'Kotova',
    twitter: '@kotova_io',
  },
  cFLvH2ZA3J5dsDdrDuV1Eyh9Jk6yasijtKQagGhMDKoKBU3pc: {
    name: 'LeoDex',
    twitter: '@leodexio',
  },
  cFKfDAGNTYdxJQm4TavKw1WGQqEv7K5QzbdmR2s6fuHorPfP5: {
    name: 'LeoDex',
    twitter: '@leodexio',
  },
  cFJ4fme8tqJyDs8oaFL9EpCA1fxHg2bFq4Tpuyjc6kW5aBkS9: { name: 'LeoDex', twitter: '@leodexio' },
  cFKpid38PmmZ8V81AHaZAhHzzpRbsf7Xw5PYt5ajTXAUvHoTQ: {
    name: 'Li.Fi',
    twitter: '@lifiprotocol',
  },
  cFJt567jd8vooomo6z86sS9qenBodSYyPb6CKgqGESYJS4cFG: {
    name: 'Makepay',
    twitter: null,
  },
  cFMJDzkYkDNWLHwvZFF6eQofeN3zkAKgaj1Qou9juQDsJ9yGZ: {
    name: 'MakePay.io - OM',
    twitter: '@MakePayio',
  },
  cFPWhtZhoxt3FLgxAJasebmSNtVvCza1KeDEkR9pm1quCp46T: {
    name: 'MetaMask',
    twitter: '@MetaMask',
  },
  cFMaDHQWsJQqDktnXuEM8fjx4EVzvfHpwJS1KgcEW6Xchv6L7: {
    name: 'MetaMask',
    twitter: '@MetaMask',
  },
  cFP82c86HiP35H7TwYziqnmUjSym3YdT3U2HwgrqN7krTyyih: {
    name: 'Moca',
    twitter: '@moca_app',
  },
  cFNmhAeG1L7f4KrbPvsZyUM8xsNmVbJ51AKv4zgHRaTrF4kBf: {
    name: 'Monkey DEX',
    twitter: '@monkeygodlabs',
  },
  cFNaYkHTE7EXMucztVyQ2gysvvHrL3vAbJ8dUJAG6HuabeBrV: {
    name: 'Multiswap',
    twitter: '@0xMultiSwap',
  },
  cFN122fMqitRHRxhVnPHuGeQG1GQ5dQXb25J4FoJmn74x7Mhe: { name: 'OKX Wallet', twitter: '@okxweb3' },
  cFJ3dosNpW1X2GniSPsUKzWMnJW7NBBcNbimUBDnxa1Cfb551: {
    name: 'OrangeRock',
    twitter: '@orangerock.xyz',
  },
  cFLHh2gi9CUc6WvbjSQjuihuDr4p9vECzdfcN1eNKPtDBr84n: { name: 'Origamix', twitter: null },
  cFLU48uwzQUDXd6XAg1EZnEK9tfYEAE8SwyGJ7aC23GcktCJV: {
    name: 'Portage',
    twitter: null,
  },
  cFLoQ3WWZCTGmh9DwaZe9e9FaMKK2mGcKfZvgmxxKfGfed7bX: {
    name: 'Portal',
    twitter: null,
  },
  cFLEx1vooz7BN5HCA4pVuobg9SixmhEGuGirHddWWLKYyLT3u: {
    name: 'Quantron.one',
    twitter: null,
  },
  cFNx21kQWmr9wsqq29zWM7RpDBKv4bctudEUE6J22Hd4NUUHR: { name: 'Rango', twitter: '@RangoExchange' },
  cFNwdVLSqw8zBC5aXUGCDc1aeoinWvtFkMnofxYB7BhWboSiq: {
    name: 'Ravn',
    twitter: '@ravnexchange',
  },
  cFPZ7XoAWHFBJy2t2t5rupQ3fvMKRyCpxDHjnmtD42XAEjxcW: { name: 'SafePal', twitter: '@SafePal' },
  cFK6mYjpajcwPDZ7JUsac8XUoVSJnhjL43ZMZW7YoN8HE4dD8: {
    name: 'ShapeShift',
    twitter: '@ShapeShift',
  },
  cFMeDPtPHccVYdBSJKTtCYuy7rewFNpro3xZBKaCGbSS2xhRi: {
    name: 'ShapeShift',
    twitter: '@ShapeShift',
  },
  cFPN2ZL5YmHRBcfWvEFoKbGKFFVJR3nN95ym714GCPkASbNiX: {
    name: 'Shieldz Swap',
    twitter: '@shieldzcash',
  },
  cFPD5DrrsHb7Wi5nmBcFuPDcGRsWhv5Bz6vvzGqFYPFhbR3Sw: {
    name: 'Squid',
    twitter: '@squidrouter',
  },
  cFMYQgx3LhxLNDEiFC5nLXp5r1ZUrXocrQDqJB1Z3mqEegT6g: {
    name: 'SubWallet',
    twitter: '@subwalletapp',
  },
  cFNKcQzbNift6adwEYbXYTrLhPotn4Kb9JFpZVJti43264Mv2: {
    name: 'SubWallet',
    twitter: '@subwalletapp',
  },
  cFJySAo3RbrtKWWb9J86jqnfTjpDCXAQ4bcJR9kt6S37i7eey: {
    name: 'swap.chainflip.io',
    twitter: '@Chainflip',
  },
  cFN3CjHtr3QdUymjhQPFgHzF3WiNNQy36DJxhLwet269qPWaQ: {
    name: 'SwapBot',
    twitter: '@DragonLabsAsia',
  },
  cFLwKmuUTZqF8HgZcwjrYeSSeEKrZEw1cL8Ua7RM6WS6QKqKE: { name: 'SwapDesk', twitter: '@Swap_Desk' },
  cFNwtr2mPhpUEB5AyJq38DqMKMkSdzaL9548hajN2DRTwh7Mq: {
    name: 'SwapKit',
    twitter: '@SwapKitPowered',
  },
  cFL4To8Uow6B1hk4dNrhWhvKpkBtnUTrVdWCEKCaXiXMMztjM: {
    name: 'SwapKit',
    twitter: '@SwapKitPowered',
  },
  cFJZ15BV75iMChsXkMvCTudzLGdKkKCAgE3bPvnJjJEhi79mM: {
    name: 'SwapperXYZ',
    twitter: null,
  },
  cFLK1DxGQFef5GMvCFBXpnFa44LPTjy6EfXEeg4bSyy4YVcMR: {
    name: 'SwapperXYZ',
    twitter: null,
  },
  cFJZvt5AiEGwUiFFNxhDuLRcgC1WBR6tE7gaQQfe8dqbzoYkx: {
    name: 'Symbiosis',
    twitter: '@symbiosis_fi',
  },
  cFLraJ446JFyGxmXhEwbcFQrWoWbGL3n18giQ99ktVFFP2LaJ: {
    name: 'Talisman',
    twitter: '@wearetalisman',
  },
  cFJ2BuJiZyb7WdwwZSKYHSrchscNDGAZUxePoLJJGXjGduzGa: {
    name: 'Talisman',
    twitter: '@wearetalisman',
  },
  cFN7zHCj66aD111jqnUDNUdPJJWh3LL8F9DMGXvZqCFNMW45G: {
    name: 'Tangem',
    twitter: '@Tangem',
  },
  cFJjZKzA5rUTb9qkZMGfec7piCpiAQKr15B4nALzriMGQL8BE: { name: 'THORSwap', twitter: '@THORSwap' },
  cFLdvBS9Gq9iqB8Zdb5cmnWgmhqvEojQYGMBquDz7xRiSvsJV: { name: 'THORSwap UI', twitter: '@THORSwap' },
  cFLuWQcabsKpegned1ka3Qad6cTATzpgwLYZK8U5spmkG9MEf: {
    name: 'THORWallet',
    twitter: '@THORWalletDEX',
  },
  cFJz59ZZaiaJyfZsjsQTW48MfnnUsvKLkKRBYzsaudw5AUaP4: {
    name: 'Trezor',
    twitter: '@Trezor',
  },
  cFNqDaZ9apGKt9uXaGQGucWuizVeTms2cXq8hnYM8g7y99Cpy: { name: 'Trocador', twitter: '@TrocadorApp' },
  cFJibLYo59hWoy93d9AgGzR6NfvRywcPFN4SEzhJP2toA7Ffu: {
    name: 'Trust Wallet',
    twitter: '@TrustWallet',
  },
  cFLre1qinRDSoxnQ4sFEXRde58jkmkVMX7B2NFGkgZJ9pQLqF: {
    name: 'Trust Wallet',
    twitter: '@TrustWallet',
  },
  cFL6CFZToDFaKC9M6wrBfULvjRi5UfqBNERLg57yDsqt7CnsG: {
    name: 'Trust Wallet',
    twitter: '@TrustWallet',
  },
  cFLTzujZfsG2mdaQ4MJRZ36uD4Y2U5y7sLhEccS7N2gfqQPqj: {
    name: 'Vultisig',
    twitter: '@vultisig',
  },
  cFKxx2SdSkCyVrVtisXmYkvzz1XqHKnBJ9ko6oSn4mYw3T7pn: { name: 'WAGMI', twitter: '@wagmidotglobal' },
  cFN3jekww8jxB4FZSPuVaT9K6ia2osL97wmMmHvavQMEhm8gg: { name: 'Wagyu', twitter: '@PerpetualCow' },
  cFPGQVB86HRbJwHneuKF7RPvD8Lq4soQLHjw82WCB4y9as9TP: {
    name: 'WinBit32.com',
    twitter: '@WinBit32',
  },
  cFLNpyKb8xpBvi9dVXY6wVioLBzM5tGVXTqoWJm3Xxs1gZoJq: {
    name: 'Xgram',
    twitter: null,
  },
  cFMDwBJmeivhWdYp6wSjDUdzqDV64A4efceRYHyHWTPHfQUZX: { name: 'Xverse', twitter: '@xverse' },
  cFMu4ZZUmkQTWmK56eXY2nUqjgUayEpvoQoi4dbhvsb6Einod: { name: 'Warphole', twitter: '@warpholeio' },
} as const;

export const lpAliasMap: AccountAliasMap = {
  cFLBKavxvThwqLWNr7cTwtqhYD6jDqXM31d6QoTLvuK4X78ve: { name: 'CumpsD', twitter: '@cumpsd' },
  cFKy4xbhLxvAVxYuPEWbbTJTed5WtyqNVikH2fS2WYLNHRrFh: {
    name: 'TreStylez',
    twitter: '@StylezCrypto',
  },
  cFKHPcU7dWqZjQarJerUei1ZJWCSGb2AC4VhW5axwYzTsaYRT: { name: 'Shaun', twitter: '@SavcatEth' },
  cFKbPkHcjWs6oryCc4L8i7hgGgFBgS73V8aRpzvQAXykJRrz1: {
    name: 'ChainflipGod',
    twitter: '@chainflipgod',
  },
  cFHy5rshwuXtRvXyEt9a2eK4mzPbs4WqwGkGPWT9XP7jAc2kB: {
    name: 'ChainflipGod',
    twitter: '@chainflipgod',
  },
  cFMboYsd4HvERKXX11LyvZXuTcQzV7KAe9ipP4La5vUs8fd4e: {
    name: 'ChainflipGod',
    twitter: '@chainflipgod',
  },
  cFMVQrUbuTuXmeRinPQovRkCgoyrrRd3N4Q5ZdHfqv4VJi5Hh: {
    name: 'ChainflipGod',
    twitter: '@chainflipgod',
  },
  cFNzKSS48cZ1xQmdub2ykc2LUc5UZS2YjLaZBUvmxoXHjMMVh: { name: 'JIT Strategies', twitter: null },
  cFK6qCSmgYJACMNVk6JnCb5nkccr7yM6aZiKtXUnFAzsX7hvs: { name: 'Marky', twitter: '@Marky_CF' },
  cFJXT4WEEdfiShje4z9JMwAvMiMTu7nioPgXsE9o1KqdVrzLg: { name: 'Auros', twitter: '@Auros_global' },
  cFLGvPhhrribWCx9id5kLVqwiFK4QiVNjQ6ViyaRFF2Nrgq7j: { name: 'Selini', twitter: '@SeliniCapital' },
  cFKZarxpf9MVwzzmYUtQfV61PRkYgTj9wUgUCeuKpKgMLrTow: { name: 'Selini', twitter: '@SeliniCapital' },
  cFLBRkucKofjzUNnFpSoW8Lv4RK24K5tUPFKAWgdrBci9WPDY: { name: 'Selini', twitter: '@SeliniCapital' },
  cFP89cUtPvRYqbnPdT8o3jNGfBbkHLKSHGZCtP248c22hj5iw: { name: 'Selini', twitter: '@SeliniCapital' },
  cFJFN3DAE2wyo655yEn5ewaHQk2BLG7ctCDpBHnb4Wkb3jkN8: { name: 'Selini', twitter: '@SeliniCapital' },
  cFJsDTPT4Pcwco6raEz5PJC65nrdvhcu3ZoEBhtQxapsWmB8A: { name: 'Tokka Labs', twitter: '@TokkaLabs' },
  cFPJNbXH9KNP1CRejnf19ARopcS8w8c4teTz5GF3G36MZRWJG: { name: 'curiouspleb', twitter: null },
  cFNBZ5iYqorZcAEjpUSHgt6Ghy4Hmf9sNK6rRYemEa93Xnark: { name: 'curiouspleb', twitter: null },
  cFNgY2xnF9jvLLJ9TTtFwVTUCoo9aAX26UveiN7NftzkhEyYW: { name: 'curiouspleb', twitter: null },
  cFLZS9GDX4CeXWdjqm2sXmVUNqW1H71BK5nfUXHo6qtKDqNHu: { name: 'Gonzo', twitter: null },
  cFJxVfwcjkFgqvVPP2C2fmjEHgMj5Hc6wvYUQgiSddvQbDvUj: { name: 'BrodaNoel', twitter: null },
} as const;

// https://github.com/chainflip-io/chainflip-backend/tree/ba71514e404efe2fe0fda5925238afb642a99a9e/state-chain/node/src/chain_spec
export const GENESIS_LP_ACCOUNT_IDS = [
  // perseverance
  'cFN2sr3eDPoyp3G4CAg3EBRMo2VMoYJ7x3rBn51tmXsguYzMX',
  // sisyphos
  'cFNDZDhGLS4ZKE2VjuWbqwgBKGznATxXbpdabrLiiR75hJi71',
  // backspin
  'cFPdef3hF5zEwbWUG6ZaCJ3X7mTvEeAog7HxZ8QyFcCgDVGDM',
  'cFMzM1G4He5k3Aa58X6d8yo8hRxiMVd92qrXMu1zKBXCqqTxi',
  'cFL8fmgKZcchhtLagBH2GKfsuWxBqUaD5CYE1m7DFb8DBSLJ1',
  'cFJt3kyUdXvaoarfxJDLrFmHFqkXUgnVZ4zqqDLLTRjbJosmK',
  'cFNyvsgnmKk3SyL1Z6PdVXk16wrFsEcQUq1owXefWQpvQJbxZ',
];
