let captions = [
  "1886: Dial Square is founded. A group of workers at the Royal Arsenal munitions factory in Woolwich, south-east London, formed the club. It started as Dial Square, named after a workshop at the factory, and soon became Royal Arsenal. It turned professional and became Woolwich Arsenal in 1893, the year it joined the Football League as the first southern club in the competition. The club's later name and its cannon crest both come from those factory roots.",
  "1913: The move to Highbury. After years of struggling at the Manor Ground in Plumstead, the club was relegated in 1913 and moved across London to Highbury in north London. Chairman Henry Norris drove the move, and it put the club in a much larger catchment area. The club soon dropped Woolwich from its name. After the First World War, Arsenal were elected to the expanded First Division in 1919 ahead of Tottenham, a decision that is still argued over. They have stayed in the top flight ever since.",
  "1925: Herbert Chapman arrives. Chapman, who had won league titles with Huddersfield Town, became manager in 1925. He brought a modern, tactical approach to the game. Under him Arsenal adopted the WM formation after the offside law changed, with a deeper-lying centre-half. He was also an innovator off the pitch, pushing for floodlights, numbered shirts and club-owned medical care. Most of what Arsenal became over the next decade traces back to him.",
  "1930: The first major trophy. Arsenal beat Huddersfield Town 2 to 0 in the FA Cup final at Wembley, with goals from Alex James and Jack Lambert. It was the club's first major honour, and it came against Chapman's old team. The airship Graf Zeppelin flew over Wembley during the match. The win proved Chapman's methods worked and began the club's first golden era.",
  "1930s: The first dynasty. Arsenal won five league titles in the decade, in 1931, 1933, 1934, 1935 and 1938, plus another FA Cup in 1936. Chapman died suddenly in January 1934 but his team kept winning under his successors. The club's standing in the game showed in the nearby Underground station being renamed Arsenal in 1932. This was the era when Arsenal became England's biggest club.",
  "1971: The first Double. Bertie Mee's side won the league title by beating Tottenham 1 to 0 at White Hart Lane on the last night of the season. Days later they beat Liverpool 2 to 1 after extra time in the FA Cup final, with Charlie George scoring the winner. It was only the second league and FA Cup Double of the twentieth century. The result lifted the club after decades without a league title.",
  "1989: Anfield. George Graham's Arsenal went to Liverpool on the final night needing to win by two goals to take the title. Alan Smith scored early in the second half. Then Michael Thomas ran through in stoppage time and scored to win the league in the last minute of the season. It is probably the most dramatic finish to a title race in English football.",
  "1996: Arsène Wenger takes charge. Wenger arrived from Japan's Nagoya Grampus Eight, and many English fans had never heard of him. He overhauled the players' diet, training and preparation, and he recruited heavily from abroad. His arrival marked the point where English football began to change its approach to fitness and foreign talent, and Arsenal were its first big beneficiary.",
  "1998 and 2002: The Doubles. In 1997 to 98, Wenger's first full season, Arsenal overtook Manchester United to win the league, then beat Newcastle 2 to 0 in the FA Cup final. In 2001 to 02 they won the title again, clinching it at Old Trafford, and beat Chelsea 2 to 0 in the Cup final. Between them the two Doubles showed Arsenal could win against the strongest sides of the Premier League era.",
  "2003 to 04: The Invincibles. Arsenal went through a 38-game Premier League season without losing, with 26 wins and 12 draws. They clinched the title at White Hart Lane in April 2004. The unbeaten run in the league eventually reached 49 games, ending at Old Trafford in October 2004. No top-flight English side had gone a whole league season unbeaten since Preston North End in 1888 to 89, and the achievement remains unmatched in the modern era."
];

let photo = document.getElementById("timeline");
let caption = document.getElementById("caption");

photo.onmousemove = function (event) {
  // Each section is one tenth of the photo's width
  let sectionWidth = photo.width / 10;

  // Section number from 0 to 9
  let section = Math.floor(event.offsetX / sectionWidth);

  if (section < 10) {
    caption.textContent = captions[section];
  }
};

photo.onmouseleave = function (event){
  caption.textContent = "No date selected";
}