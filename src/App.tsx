// @ts-nocheck
import {useState} from "react"
function App() {
  const[page,setPage]=useState("home")
  const[signups,setSignups]=useState(12)
  const[selectedTournament,setSelectedTournament] = useState(null)
  const[selectedEvent,setSelectedEvent] = useState(null)
  const[registrations,setRegistrations] = useState({})
  const[members,setMembers] = useState([
      {name:"Alice",gender:"Female",grade:"freshman",level:"Advanced",email:"alice@gmail.com"},
      {name:"Tim",gender:"Male",grade:"sophomore",level:"Intermediate",email:"time@gmail.com"},
      {name:"Bob",gender:"Male",grade:"junior",level:"Beginner",email:"bob@gmail.com"},
      {name:"Toby",gender:"Male",grade:"junior",level:"Beginner",email:"toby@gmail.com"},
      {name:"Andy",gender:"Male",grade:"junior",level:"Beginner",email:"andy@gmail.com"},
      {name:"Sarah",gender:"Female",grade:"junior",level:"Beginner",email:"sarah@gmail.com"},
      {name:"Fiona",gender:"Female",grade:"junior",level:"Beginner",email:"fiona@gmail.com"},
      {name:"Candy",gender:"Female",grade:"junior",level:"Beginner",email:"candy@gmail.com"},
      {name:"Angela",gender:"Female",grade:"junior",level:"Beginner",email:"angela@gmail.com"},
      {name:"Claire",gender:"Female",grade:"junior",level:"Beginner",email:"claire@gmail.com"},
      {name:"Tony",gender:"Male",grade:"junior",level:"Beginner",email:"tony@gmail.com"},
      {name:"Ryex",gender:"Male",grade:"junior",level:"Beginner",email:"ryex@gmail.com"}])
  const events = ["Men's Singles","Women's Singles","Men's Doubles","Women's Doubles","Mixed Doubles",]
  const clubEvents = [{
      id:1,
      name:"Tuesday Open Gym",
      time:"7:00 PM - 9:00 PM",
      location:"Gym Court1"},
      {id:2,
          name:"Friday Training",
          time:"6:00 PM - 8:00 PM",
          location:"Gym Court2"},
      {id:3,
          name:"Weekend Social Play",
          time:"2:00 PM - 5:00 PM",
          location:"Gym Court3"}]
  const[newName,setNewName] = useState("")
  const[newGender,setNewGender] = useState("")
  const[newGrade,setNewGrade] = useState("")
  const[newLevel,setNewLevel] = useState("")
  const[newEmail,setNewEmail] = useState("")
  const[registrationName,setRegistrationName]=useState("")
  const[registrationError,setRegistrationError] = useState("")
  const [partnerName,setPartnerName] = useState("")
  const [eventSignupName,setEventSignupName] = useState("")
  const [eventSignupError,setEventSignupError] = useState("")
  const [eventRegistrations,setEventRegistrations] = useState({})
  const [currentUser,setCurrentUser] = useState("")
  const [loginMode,setLoginMode] = useState("login")
  const [activityCounts,setActivityCounts] = useState({})
  const [eventConfirmedAttendance,setEventConfirmedAttendance] = useState({})
  const [matchWinners,setMatchWinners] = useState({})
  const [rounds,setRounds] = useState({})
  const [champions,setChampions] = useState({})
  const [roundRobinSchedules,setRoundRobinSchedules]=useState({})
  const [roundRobinWinners,setRoundRobinWinners] = useState({})
  const [roundRobinScores,setRoundRobinScores] = useState({})
  const activePlayers = 34
  const leaders = [
      {name: "Emily",position:"President"},
      {name: "Kevin",position:"Vice President"},]
  const tournaments = [
      {id:1,
      name:"Fall Open 2026",
      registrationOpen:"2026-06-10",
      registrationClose:"2026-09-10",
      tournamentDate:"2026-09-15",
      maxPlayers:16},
      {id:2,
      name:"Spring Championship",
      registrationOpen:"2027-02-10",
      registrationClose:"2027-03-10",
      tournamentDate:"2027-03-15",
      maxPlayers:16}]
  function addMember(){
      if(!newName || !newGender || !newGrade || !newLevel || !newEmail){
          alert("Please fill in all fields!")
          return}
      const newMember = {
          name: newName,
          gender: newGender,
          grade: newGrade,
          level : newLevel,
          email : newEmail,}
      setMembers([...members,newMember])
      setCurrentUser(newName)
      setLoginMode("login")
      setNewName("")
      setNewGender("")
      setNewGrade("")
      setNewLevel("")
      setNewEmail("")}

  function registerPlayer(){
      const memberExists = members.find((member)=>member.name === registrationName)
      if (!memberExists){setRegistrationError("Member not found!")
          return}
      if (selectedEvent === "Men's Singles" && memberExists.gender !== "Male"){
          setRegistrationError("Only male players can enter!")
          return}
      if (selectedEvent === "Women's Singles" && memberExists.gender !== "Female"){
          setRegistrationError("Only female players can enter!")
          return}
      const currentPlayers = registrations[registrationKey]||[]
      const partnerExists = members.find((member)=>member.name === partnerName)
      if(isDoubles && !partnerExists){setRegistrationError("Partner not found!")
          return}
      if(isDoubles && registrationName === partnerName){setRegistrationError("Cannot team with yourself!")
          return}
      if (selectedEvent === "Men's Doubles"){
          if (
              memberExists.gender !== "Male" ||
              partnerExists.gender !== "Male"
          ){
              setRegistrationError("Only male players can enter!")
              return}}
      if (selectedEvent === "Mixed Doubles"){
          if (
              memberExists.gender === partnerExists.gender
          ){
              setRegistrationError("Mixed Doubles require one male and one female!")
              return}}
      if (selectedEvent === "Women's Doubles"){
          if (
              memberExists.gender !== "Female" ||
              partnerExists.gender !== "Female"
          ){
              setRegistrationError("Only female players can enter!")
              return}}
      if (isDoubles){
          const alreadyRegistered = currentPlayers.some(team =>
          team.player1 === registrationName||
          team.player2 === registrationName||
          team.player1 === partnerName||
          team.player2 === partnerName)
      if (alreadyRegistered){setRegistrationError("Player already registered")
          return}}
      if (currentPlayers.length >= selectedTournament.maxPlayers){setRegistrationError("Event Full!")
          return}
      if (!isDoubles && currentPlayers.includes(registrationName)
      ){setRegistrationError("Already registered!")
          return}
      if(isDoubles){
          const newTeam = {
              player1:registrationName,
              player2:partnerName}
          setRegistrations({...registrations,[registrationKey]:[...currentPlayers,newTeam]})
          }else{
              setRegistrations({...registrations,[registrationKey]:[...currentPlayers,registrationName]})}
      setRegistrationError("")
      setRegistrationName("")
      setPartnerName("")}
  function registerEvent(eventId){
      const memberExists = members.find(
          (member)=>member.name === eventSignupName)
      if(!memberExists){
          setEventSignupError("Member not found!")
          return}
      const currentSignups = eventRegistrations[eventId] || []
      if(currentSignups.includes(eventSignupName)){
          setEventSignupError("Already signed up for this event!")
          return}
      setEventRegistrations({...eventRegistrations,[eventId]:[...currentSignups,eventSignupName]})
      setEventSignupName("")
      setEventSignupError("")}
  function removeEventRegistration(eventId,nameToRemove){
      const currentSignups = eventRegistrations[eventId] || []
      const updatedSignups = currentSignups.filter((name)=> name !== nameToRemove)
      setEventRegistrations({...eventRegistrations,[eventId]:updatedSignups})}
  function confirmEventAttendance(eventId,name){
      if(!isAdmin()){
          return}
      const currentConfirmed = eventConfirmedAttendance[eventId] || []
      if(currentConfirmed.includes(name)){
          setEventSignupError("Attendence already confirmed!")
          return}
          setEventConfirmedAttendance({...eventConfirmedAttendance,[eventId]:[...currentConfirmed,name]})
          setActivityCounts({...activityCounts,[name]:(activityCounts[name] || 0)+1})
          setEventSignupError("")}
  function isEventAttendanceConfirmed(eventId,name){
      return (eventConfirmedAttendance[eventId] || []).includes(name)}
  function resetWeeklyEvents(){
      if(!isAdmin()){
          return}
      setEventRegistrations({})
      setEventConfirmedAttendance({})
      setEventSignupError("")}
  function getActivityCount(memberName){
      return activityCounts[memberName] || 0}
  function isAdmin(){
      return leaders.some((leader)=>leader.name === currentUser)}
  function canRemoveEventRegistration(name){
      return currentUser === name}

  function canRemoveTournamentRegistration(entry){
      if(typeof entry === "string"){
          return currentUser === entry}
          return currentUser === entry.player1 || currentUser === entry.player2}
  function generateRoundRobin(players){
      const matches = []
      for(let i = 0; i < players.length; i++){
          for(let j = i + 1; j < players.length; j++){
              matches.push({
                  player1:players[i],player2:players[j]})}}
      return matches}
  function generateRoundRobinSchedule(){
      const entries = registrations[registrationKey] || []
      if(entries.length < 2){
          setRegistrationError("Need at least 2 entries!")
          return}
      const matches = generateRoundRobin(entries)
      setRoundRobinSchedules({...roundRobinSchedules,[registrationKey]:matches})
      setRoundRobinWinners({...roundRobinWinners,[registrationKey]:{}})
      setRegistrationError("")}
  function getPlayerName(player){
      if(typeof player === "string"){
          return player}
          return `${player.player1}+${player.player2}`}
  function generateBracket(){
      const entries = registrations[registrationKey] || []
      if(entries.length < 2){
          setRegistrationError("Need at least 2 entries!")
          return}
      const shuffled = [...entries]
      shuffled.sort(()=>Math.random()-0.5)
      const matches=[]
      for(let i=0;i<shuffled.length;i+=2){
          matches.push({
              player1:shuffled[i],
              player2:shuffled[i+1]|| "Bye"})}
      setRounds({...rounds,[registrationKey]:[matches]})}
  const registrationKey = selectedTournament && selectedEvent
      ?`${selectedTournament.id}-${selectedEvent}`:""
      const isDoubles = selectedEvent?.includes("Doubles")
      const currentEntries = registrations[registrationKey] || []
      const useRoundRobin = currentEntries.length <= 4
      const roundRobinMatches =
        !isDoubles
          ? generateRoundRobin(currentEntries)
          :[]
      console.log(currentEntries)
      console.log(roundRobinMatches)
  function advanceRound(roundIndex){
      const currentRound = rounds[registrationKey]?.[roundIndex]
      if(!currentRound) return
      const winners=[]
      currentRound.forEach((match,index)=>{
          if(match.player2 === "Bye"){
              winners.push(match.player1)
              return}
          const winner = matchWinners[`${registrationKey}-${roundIndex}-${index}`]
          if(winner){winners.push(winner)}})
          if(winners.length < currentRound.length){alert("Finish all matches first!")
              return}
          if(winners.length === 1){
              setChampions({...champions,[registrationKey]:winners[0]})
              return}
          const nextRound=[]
          for(let i=0;i<winners.length;i+=2){
              nextRound.push({
                  player1:winners[i],
                  player2:winners[i+1] || "Bye"})}
          const updatedRounds = [...rounds[registrationKey]]
          updatedRounds[roundIndex+1]= nextRound
          setRounds({...rounds,[registrationKey]:updatedRounds})}
  function removeRegistration(indexToRemove){
      const currentEntries = registrations[registrationKey] || []
      const updateEntries = currentEntries.filter(
          (_,index)=> index !== indexToRemove)
      setRegistrations({...registrations,[registrationKey]:updateEntries})
      }
  function selectRoundRobinWinner(matchIndex,winner){
      const currentWinners = roundRobinWinners[registrationKey] || {}
      setRoundRobinWinners({
          ...roundRobinWinners,[registrationKey]:{...currentWinners,[matchIndex]:winner}})}
  function updateRoundRobinScore(matchIndex,gameIndex,player,value){
      const currentScores = roundRobinScores[registrationKey] || {}
      const currentMatchScore = currentScores[matchIndex] || [
          {p1:"",p2:""},
          {p1:"",p2:""},
          {p1:"",p2:""}]
     const updatedMatchScore = [...currentMatchScore]
     updatedMatchScore[gameIndex] = {...updatedMatchScore[gameIndex],[player]:value}
     setRoundRobinScores({...roundRobinScores,[registrationKey]:{...currentScores,[matchIndex]:updatedMatchScore}})}
  function getRoundRobinMatchResult(match,matchIndex){
      const scores = roundRobinScores[registrationKey]?.[matchIndex] || []
      let player1Games = 0
      let player2Games = 0
      let player1Points = 0
      let player2Points = 0
      scores.forEach((game)=>{
          const p1 = Number(game.p1)
          const p2 = Number(game.p2)
          if(!p1 && !p2){
              return}
          player1Points += p1
          player2Points += p2
          if(p1 > p2){
              player1Games += 1
              }
          if(p2 > p1){
              player2Games += 1}
              })
          if(player1Games >= 2){
              return {
                  winner:getPlayerName(match.player1),
                  loser:getPlayerName(match.player2),
                  player1Games,
                  player2Games,
                  player1Points,
                  player2Points,
                  completed:true}}
         if(player2Games >=2){
             return {
                  winner:getPlayerName(match.player2),
                  loser:getPlayerName(match.player1),
                  player1Games,
                  player2Games,
                  player1Points,
                  player2Points,
                  completed:true}}
            return {
                winner:null,
                loser:null,
                player1Games,
                player2Games,
                player1Points,
                player2Points,
                completed:false}}
  function getRoundRobinStandings(){
      const schedule = roundRobinSchedules[registrationKey] || []
      const standings = {}
      schedule.forEach((match,index)=>{
          const player1Name = getPlayerName(match.player1)
          const player2Name = getPlayerName(match.player2)
      if(!standings[player1Name]){
          standings[player1Name] = {
              name:player1Name,
              wins:0,
              gameDiff:0,
              pointDiff:0}}
      if(!standings[player2Name]){
          standings[player2Name] = {
              name:player2Name,
              wins:0,
              gameDiff:0,
              pointDiff:0}}
      const result = getRoundRobinMatchResult(match,index)
      if(result.completed){
          standings[result.winner].wins += 1
          standings[player1Name].gameDiff += result.player1Games - result.player2Games
          standings[player2Name].gameDiff += result.player2Games - result.player1Games
          standings[player1Name].pointDiff +=result.player1Points - result.player2Points
          standings[player2Name].pointDiff +=result.player2Points - result.player1Points
          }})
      return Object.values(standings).sort((a,b)=>{
          if(b.wins !== a.wins){
              return b.wins - a.wins}
          if(b.gameDiff !== a.gameDiff){
              return b.gameDiff - a.gameDiff}
              return b.pointDiff - a.pointDiff})}
  function selectWinner(roundIndex,index,winner){
      const key = `${registrationKey}-${roundIndex}-${index}`
      setMatchWinners({...matchWinners,[key]:winner})}
  function selectRound2Winner(winner){setChampions({...champions,[registrationKey]:winner})}
  function getTournamentStatus(tournament){
      const today = new Date()
      const openDate = new Date(tournament.registrationOpen)
      const closeDate = new Date(tournament.registrationClose)
      if(today < openDate){
          return "Coming soon"}
      if(today > closeDate){
          return "Registration Closed"}
      return "Registration Open"}
  if(!currentUser){
      return(
          <div>
          <h1>🏸 Badminton Club Portal</h1>
          {loginMode === "login" && (
              <div>
          <h2>Login</h2>
          <select
          value={currentUser}
          onChange={(e)=>setCurrentUser(e.target.value)}>
          <option value="">Select user</option>
          {members.map((member)=>(
              <option
              key={member.email}
              value={member.name}>
              {member.name} - Member
              </option>))}
              {leaders.map((leader)=>(
                  <option
                  key={leader.name}
                  value={leader.name}>
                  {leader.name} - Admin
                  </option>))}
              </select>
              <br/><br/>
              <p>Not a club member yet?</p>
              <button onClick={()=>setLoginMode("join")}>
              Join the Club
              </button>
              </div>)}
         {loginMode === "join" &&(
             <div>
             <h2>Join the club</h2>
             <input
             placeholder="Name"
             value={newName}
             onChange={(e)=>setNewName(e.target.value)}
             />
             <br/><br/>
             <select
             value={newGender}
             onChange={(e)=>setNewGender(e.target.value)}
             >
             <option value="">Select Gender</option>
             <option value="Male">Male</option>
             <option value="Female">Female</option>
             </select>
             <br/><br/>
             <input
             placeholder="Grade"
             value={newGrade}
             onChange={(e)=>setNewGrade(e.target.value)}/>
             <br/><br/>
             <input
             placeholder="Level"
             value={newLevel}
             onChange={(e)=>setNewLevel(e.target.value)}
             />
             <br/><br/>
             <input
             placeholder="Email"
             value={newEmail}
             onChange={(e)=>setNewEmail(e.target.value)}
             />
             <br/><br/>
             <button onClick={addMember}>
             Submit and Login
             </button>
             <button
             onClick={()=>setLoginMode("login")}
             style={{marginLeft:"10px"}}>
             Back to Login
             </button>
             </div>)}
             </div>)}
  return (
    <div>
      <h1>🏸 Badminton Club Portal</h1>

      <nav>
        <button onClick={() => setPage("home")}>
          Home
        </button>
        <button onClick={() => setPage("members")}>
          Members
        </button>
        <button onClick={() => setPage("events")}>
          Events
        </button>
        <button onClick={() => setPage("tournament")}>
          Tournament
        </button>
        <button onClick={() => setPage("leadership")}>
          Leadership
        </button>
        <button onClick={()=> setPage("addmember")}>
            Add Member
        </button>
      </nav>
      <div style={{marginTop:"10px"}}>
      <p>
      Current User: {currentUser}({isAdmin()?"Admin":"Member"})
      </p>
      <button onClick={()=>setCurrentUser("")}>
      Logout
      </button>
      </div>
      <hr />
      {page === "home" && (
          <div>
          <h2>Club Overview</h2>
          <div
          style={{
              background:"#f8fafc",
              padding:"22px",
              barderRadius:"16px",
              marginBottom:"20px"}}>
          <h3>Welcome to the Badminton Club Portal</h3>
          <p>
          Manage Club members,weekly events,tournament registration,match schedules,and activity participation.
          </p>
          <p>
          Total Members:{members.length}
          </p>
          </div>
          <div
          style={{
              display:"grid",
              gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",
              gap:"20px"}}>
          <div
          style={{
              background:"white",
              border:"1px solid #ddd",
              borderRadius:"16px",
              padding:"20px",
              boxShadow:"0 2px 8px rgba(0,0,0,0.08)"}}>
          <h3>Club Events</h3>
          {clubEvents.map((event)=>(
              <div
              key={event.id}
              style={{
                  borderBottom:"1px solid #eee",
                  paddingBottom:"10px",
                  marginBottom:"10px"}}>
          <h4>{event.name}</h4>
          <p>Time:{event.time}</p>
          </div>))}
          <button onClick={()=>setPage("events")}>
          View Events
          </button>
          </div>
          <div
          style={{
              background:"white",
              border:"1px solid #ddd",
              borderRadius:"16px",
              padding:"20px",
              baxShadow:"0 2px 8px rgba(0,0,0,0.08)"}}>
          <h3>Tournaments</h3>
          {tournaments.map((tournament)=>(
              <div
              key={tournament.id}
              style={{
                  borderBottom:"1px solid #eee",
                  paddingBottom:"10px",
                  marginBottom:"10px"}}>
          <h4>{tournament.name}</h4>
          <p>Date:{tournament.tournamentDate}</p>
          <p>Status:{getTournamentStatus(tournament)}</p>
          </div>))}
          <button onClick={()=>setPage("tournament")}>
          View Tournaments
          </button>
          </div>
          </div>
          </div>
          )}
      {page === "members" && (
      <div>
        {members.map((member) => (
            <div
            key={member.email}
            style={{
                border:"1px solid gray",
                padding:"10px",
                margin:"10px",
                borderRadius:"10px",
                }}
            >
            <h4>{member.name}</h4>
            <p>Gender:{member.gender}</p>
            <p>Grade: {member.grade}</p>
            <p>Level: {member.level}</p>
            <p>Email:{member.email}</p>
            <p>Activity Count: {getActivityCount(member.name)}</p>
            <hr />
            </div>
         ))}
       </div>
       )}
   {page === "events" && (
       <div>
       <h2>Club Events</h2>
       {isAdmin() && (
       <button onClick={resetWeeklyEvents}>
       Reset Weekly Event Signups
       </button>)}
      <input
      placeholder="Enter member name"
      value={eventSignupName}
      onChange={(e)=>setEventSignupName(e.target.value)}/>
      <p>{eventSignupError}</p>
      {clubEvents.map((event)=>(
          <div
          key={event.id}
          style={{
              border:"1px solid gray",
              padding:"10px",
              margin:"10px",
              borderRadius:"10px"}}>
              <h3>{event.name}</h3>
              <p>Time:{event.time}</p>
              <p>Location:{event.location}</p>
              <p>Current Signups: {(eventRegistrations[event.id] || []).length}</p>
              <button onClick={()=>registerEvent(event.id)}>
              Sign up
              </button>
              <h4>Signed up Members</h4>
              {(eventRegistrations[event.id]||[]).length === 0 ? (
              <p>No signups yet.</p>
              ):(
              (eventRegistrations[event.id] || []).map((name,index)=>(
                  <div key={index}>
                  <span>{name}</span>
                  {canRemoveEventRegistration(name) && (
                  <button onClick={()=>removeEventRegistration(event.id,name)}
                  style={{marginLeft:"10px"}}>
                  Remove
                  </button>)}
              {isAdmin() && !isEventAttendanceConfirmed(event.id,name)&&(
              <button
              onClick={()=>confirmEventAttendance(event.id,name)}
              style={{marginLeft:"10px"}}>
              Confirm Attended
              </button>)}
              {isAdmin() && isEventAttendanceConfirmed(event.id,name) && (
              <span style={{marginLeft:"10px"}}>
              ✅ Confirmed
              </span>)}
                  </div>)))}
                  </div>))}
                  </div>)}
   {page === "leadership" &&(
       <div>
       <h2>Leadership Team</h2>
       {leaders.map((leader) => (
           <div
           style = {{
               border:"1px solid gray",
               padding: "10px",
               margin:"10px",
               borderRadius:"10px",
               }}
           >
           <h4>{leader.name}</h4>
           <p>{leader.position}</p>
           </div>
           ))}
       </div>
       )}
   {page === "tournament" && (
       <div>
       <h2>Tournament</h2>
       {tournaments.map((tournament)=>(
           <div
           key={tournament.id}
           style={{
               border:"1px solid gray",
               padding:"10px",
               margin:"10px",
               borderRadius:"10px",}}>
           <h3>{tournament.name}</h3>
           <p>Status:{getTournamentStatus(tournament)}</p>
           <button
           disabled={getTournamentStatus(tournament) !== "Registration Open"}
           onClick = {()=>{
               setSelectedTournament(tournament)
               setPage("tournamentdetail")}}>
             View Tournament
           </button>
        </div>
        ))}
       </div>
     )}
    {page ==="tournamentdetail" && selectedTournament && (
        <div>
        <h2>{selectedTournament.name}</h2>
        <p>Date:{selectedTournament.tournamentDate}</p>
        <p>Status:{getTournamentStatus(selectedTournament)}</p>
        <hr/>
        <h3>Events</h3>
        {events.map((event) =>(
            <button
            key={event}
            onClick ={()=>{
                setSelectedEvent(event)
                setPage("eventdetail")}}>
            {event}
            ({(registrations[`${selectedTournament.id}-${event}`]||[]).length})
            </button>))}
        <br/><br/>
        <button onClick={()=> setPage("tournament")}>
          Back
        </button>
        </div>
        )}

    {page === "eventdetail" && (
        <div>
        <h2>{selectedTournament.name}</h2>
        <h3>{selectedEvent}</h3>
        <p>
          Capacity:
          {(registrations[registrationKey] ||[]).length}/{selectedTournament.maxPlayers}
        </p>
        <hr/>
        <h4>Registered Players</h4>
        <input
        placeholder = "Enter Name"
        value = {registrationName}
        onChange = {(e)=>setRegistrationName(e.target.value)}/>
        {isDoubles && (
            <>
            <br/><br/>
            <input
            placeholder="Partner Name"
            value = {partnerName}
            onChange = {(e)=>setPartnerName(e.target.value)}
            />
            </>)}
        <p>{registrationError}</p>
        <button onClick={registerPlayer}>
          Register
        </button>
        <br></br>
        {!useRoundRobin && isAdmin() && (
            <button onClick={generateBracket}>
              Generate Bracket
            </button>
            )}
        <hr/>
        <h4>Registered Players</h4>
        {!registrations[registrationKey] ||registrations[registrationKey].length ===0?(
            <p>No registration yet.</p>
            ):(
                registrations[registrationKey].map((entry,index)=>(
                    <div key={index}>
                    <span>
                        {typeof entry === "string"
                             ?entry:`${entry.player1}+${entry.player2}`}
                    </span>
                    {canRemoveTournamentRegistration(entry) &&(
                    <button
                        onClick={()=>removeRegistration(index)}>
                        Remove
                    </button>)}

                        </div>)))}
        <hr/>
        {useRoundRobin && (<>
        <h4>Round Robin Schedule</h4>
        {isAdmin() && (
        <button onClick={generateRoundRobinSchedule}>
        Generate Round Robin Schedule
        </button>)}
        {(roundRobinSchedules[registrationKey] || []).length === 0 ?(
            <p>No schedule generated yet.</p>
            ):(
                <div
                style={{
                    background:"#f8fafc",
                    padding:"30px",
                    borderRadius:"16px",
                    marginTop:"20px"}}>
                    {(roundRobinSchedules[registrationKey] || []).map((match,index)=>{
                        const winners=roundRobinWinners[registrationKey] || {}
                        const selectedWinner = winners[index]
                        return(
                            <div
                            key = {index}
                            style={{
                                background:"white",
                                border:"1px solid #ddd",
                                borderRadius:"12px",
                                padding:"16px",
                                marginBottom:"24px",
                                minWidth:"220px",
                                boxShadow:"0 2px 8px rgba(0,0,0,0.1)"}}>
                                <div
                                style={{
                                    display:"flex",
                                    justifyContent:"space-between",
                                    alignItems:"center"}}>
                                <div style={{textAlign:"center",flex:1}}>
                                <p style={{fontWeight:"bold"}}>
                                {getPlayerName(match.player1)}
                                </p>
                                </div>
                               <div
                               style={{
                                   margin:"0 20px",
                                   fontWeight:"bold",
                                   color:"gray"}}>
                                    VS
                                </div>
                                <div style={{textAlign:"center",flex:1}}>
                                <p style={{fontWeight:"bold"}}>
                               {getPlayerName(match.player2)}
                                </p>
                                </div>
                                </div>
                                <div style={{
                                    marginTop:"12px",
                                    textAlign:"center"}}>
                                    {[0,1,2].map((gameIndex)=>(
                                        <div
                                        key={gameIndex}
                                        style={{
                                            marginBottom:"8px"}}>
                                            Game {gameIndex+1}:{""}
                                            <input
                                            type="number"
                                            disabled={!isAdmin()}
                                            value={
                                                roundRobinScores[registrationKey]?.[index]?.[gameIndex]?.p1 || ""}
                                            onChange={(e)=>updateRoundRobinScore(index,gameIndex,"p1",e.target.value)}
                                            style={{width:"55px",
                                                marginRight:"6px"}}/>
                                            -
                                            <input
                                            type="number"
                                            disabled={!isAdmin()}
                                            value={roundRobinScores[registrationKey]?.[index]?.[gameIndex]?.p2 || ""}
                                            onChange={(e)=>updateRoundRobinScore(index,gameIndex,"p2",e.target.value)}
                                            style={{width:"55px",
                                                marginLeft:"6px"}}/>
                                                </div>))}
                                            <p>
                                            Winner:{" "}
                                            {getRoundRobinMatchResult(match,index).winner || "TBD"}
                                            </p>
                                           </div>
                                           </div>)})}
       
        {getRoundRobinStandings().map((player,index)=>(
            <p key={player.name}>
            {index + 1}.{player.name}-{player.wins} wins,
            Game Diff: {player.gameDiff},
            Point Diff: {player.pointDiff}
            </p>))}
        {(roundRobinSchedules[registrationKey]||[]).length > 0 &&
           (roundRobinSchedules[registrationKey] || []).every((match,index) =>
            getRoundRobinMatchResult(match,index).completed ) && (
            <div
            style={{
                background:"#fef3c7",
                border:"2px solid #f59e0b",
                borderRadius:"12px",
                textAlign:"center",
                marginTop:"20px",
                padding:"24px",
                minHeight:"120px",
                display:"flex",
                flexDirection:"column",
                justifyContent:"center",
                alignItems:"center",
                gap:"12px"}}>
                <h3
                style={{margin:"0"}}>🏆 Champion</h3>
                <p
                style={{
                    fontSize:"24px",
                    fontWeight:"bold",
                    color:"#92400e",
                    margin:0}}>
                    {getRoundRobinStandings()[0].name}
                </p>
                
                </div>
                )}
            </div>)}
        </>)}
        {!useRoundRobin &&(<>
        <h4>Tournament Bracket</h4>
        <div
        style={{
            background:"#f8fafc",
            padding:"30px",
            borderRadius:"16px"}}>
        <div
        style={{
            display:"flex",
            gap:"80px",
            alignItems:"flex-start",
            marginTop:"30px"}}>
            {(rounds[registrationKey] || []).map((round,roundIndex)=>(
                <div key={roundIndex}>

            <h4
            style={{
                textAlign:"center",
                marginBottom:"20px"}}>
            Round {roundIndex+1}
            </h4>
            {round.map((match,index)=>{
                const winnerKey = `${registrationKey}-${roundIndex}-${index}`
                const selectedWinner = matchWinners[winnerKey]
                return(
                <div
                key={index}
                style={{
                    background:"white",
                    border:"1px solid #ddd",
                    borderRadius:"12px",
                    padding:"16px",
                    marginBottom:"24px",
                    minWidth:"220px",
                    boxShadow:"0 2px 8px rgba(0,0,0,0.1)",
                    display:"flex",
                    justifyContent:"space-between",
                    alignItems:"center"}}>
                    <div
                    style={{
                        textAlign:"center",
                        flex:1}}>
                <p
                style={{
                    fontWeight:"bold"}}>
                {typeof match.player1 === "string"
                    ? match.player1
                    : `${match.player1.player1}+${match.player1.player2}`}
                </p>
                {isAdmin() && (
                <button
                onClick={()=>selectWinner(roundIndex,index,match.player1)}
                style={{
                    background:selectedWinner === match.player1 ? "#22c55e":"#d1d5db",
                    color:"white",
                    border:"none",
                    padding:"8px",
                    borderRadius:"6px",
                    cursor:"pointer",
                    marginRight:"6px"}}>
                ✓ Win
                </button>)}
                </div>
                <div
                style={{
                    margin:"0 20px",
                    fontWeight:"bold",
                    color:"gray"}}>
                VS
                </div>
                <div
                style={{
                    textAlign:"center",
                    flex:1}}>
                    <p style={{
                        fontWeight:"bold"}}>

                {match.player2 === "Bye"
                    ? "Bye"
                    : typeof match.player2 === "string"
                    ? match.player2
                    :`${match.player2.player1}+${match.player2.player2}`}
                </p>

                {isAdmin() && match.player2 !== "Bye" &&(
                    <button onClick={()=>selectWinner(roundIndex,index,match.player2)}
                    style={{
                        background:selectedWinner === match.player2 ? "#3b82f6":"#d1d5db",
                        color:"white",
                        border:"none",
                        padding:"8px",
                        borderRadius:"6px",
                        cursor:"pointer"}}>
                    ✓ Win
                </button>
                )}
                </div>

                </div>
                )})}
            {isAdmin() && !champions[registrationKey] && (
                <button
                onClick={()=>advanceRound(roundIndex)}
                style={{marginBottom:"20px"}}>
                {round.length === 1
                    ? "Finish Tournament"
                    : `Generate Round ${roundIndex + 2}`}
                </button>)}
            </div>
            ))}
        </div>
        <h3
        style={{textAlign:"center",
            marginTop:"30px"}}>
            🏆 Champion
        </h3>
        {champions[registrationKey] ? (
            <div
            style={{
                background:"#fef3c7",
                border:"2px solid #f59e0b",
                borderRadius:"12px",
                padding:"20px",
                textAlign:"center",
                fontSize:"24px",
                fontWeight:"bold",
                color:"#92400e",
                maxWidth:"260px",
                margin:"0 auto"}}>
            {typeof champions[registrationKey] === "string"
                ? champions[registrationKey]
                : `${champions[registrationKey].player1}+${champions[registrationKey].player2}`}
            </div>
            ):(
                <p
                style={{
                    textAlign:"center",
                    color:"gray"}}>
                     Champion TBD</p>
                )}
        </div>
        </>)}
        <button
        onClick={()=> setPage("tournamentdetail")}>
          Back
        </button>
        </div>)}
    {page ==="addmember" && (
        <div>
        <h2>Add Member</h2>
        <input
        placeholder = "Name"
        value = {newName}
        onChange = {(e) => setNewName(e.target.value)}/>
        <br/><br/>
        <select
        value={newGender}
        onChange={(e)=>setNewGender(e.target.value)}
        >
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        </select>
        <br/><br/>
        <input
        placeholder = "Grade"
        value={newGrade}
        onChange={(e)=>setNewGrade(e.target.value)}/>
        <br/><br/>
        <input
        placeholder = "Level"
        value={newLevel}
        onChange={(e)=>setNewLevel(e.target.value)}/>
        <br/><br/>
        <input
        placeholder = "Email"
        value={newEmail}
        onChange={(e)=>setNewEmail(e.target.value)}/>
        <br/><br/>
        <button onClick={addMember}>
          Submit
        </button>
        </div>
        )}
    </div>
  )
}

export default App
