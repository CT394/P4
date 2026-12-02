/* Cole Tellechea, IS117-003, Fall 2026 */
(function() {
    var tiers=["ULV","LV","MV","HV","EV","IV","LuV","ZPM","UV","UHV","UEV","UIV","UMV","UXV","OpV","MAX"];
    var topics=[["Overview","GregTech: New Horizons is a Minecraft 1.7.10 modpack built around learning to automate materials through the use of machines. It requires you to understand how to power them, how to use them efficiently, and use them to figure out how to progress."],
        ["Progression","Each Tier in GTNH is locked behind certain materials. It is your goal to find out how to manufacture those materials using the tools available to you."],
        ["Quests","The in-game quest book guides every stage of progression with nearly 4000 unique quests to complete!"],
        ["Machines","Machines turn raw materials into parts for better machines. Higher quality machines gives higher quality resources and enable faster production rates."],
        ["Multiblocks","Multiblocks are large structures that do the job of regular machines at a much faster rate. The game is built and balanced around the use of these multiblocks, so they're pretty expensive!"],
        ["Automation","GTNH is fundamentally a game about automation. Learning how to automate the creation of everything will result is efficient factories."],
        ["Wiki","The official wiki has a list of every Machine, multiblock, item, and often tips and tricks for each. It won't tell you how to use AE2 though..."],
        ["Community","Players talk and converse about the game through their official discord. If you want to get involved or have some general questions you need answered, it's a great place to start!"]];
    var b=document.getElementById("btns").children,info=document.getElementById("info");

    function say(t,x) {
        info.innerHTML='<h2>'+t+'</h2><p>'+x+'</p><img src="images/GTNHMachineLogo.png" alt="GTNH logo">';
    }
    function eu(i) {
        return i==15?2147483647:8*Math.pow(4,i);
    }
    function fill(list,fn,tall){
        for(var i=0;i<16;i++) {
            (function(i) {
                var it=list[i];
                b[i].hidden=!!tall&&i>=list.length;
                b[i].classList.toggle("tall",!!tall);
                b[i].textContent=it?it[0]:"";
                b[i].disabled=!it;
                b[i].onclick=it?function() {
                    fn(it,i);
                }
                :null;
            })(i);
        }
    }
    function showG(e) {
        if(e)e.preventDefault();
        fill(topics,function(t) {say(t[0],t[1]);},true);
        say("What is GTNH?","Pick a topic on the left.");
    }
    function showV(e) {
        if(e)e.preventDefault();
        fill(tiers.map(function(t) {return [t];}),function(t,i){say(t[0]+" (tier "+i+")","Max voltage: "+eu(i).toLocaleString()+" EU/t. Each tier is 4x the one before.");});
        say("Voltage Tiers","Pick a tier on the left.");
    }
    document.getElementById("tabG").onclick=showG;document.getElementById("tabV").onclick=showV;
    if(location.hash=="#gtnh")showG();if(location.hash=="#voltage")showV();
})();
