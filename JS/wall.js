class wall extends partisan{
    constructor(layer,parent,index,x,y,gridPos,width,height,type){
        super(layer,index,x,y,{main:0,trigger:true,speed:5})
        this.parent=parent
        this.gridPos=gridPos
        this.width=width
        this.height=height
        this.type=type
        this.colliders={main:[[parent.entities.players,0]]}
        this.redundant=[false,false,false,false]
        this.removeMark=false
        this.initialValues()
    }
    save(){
        let composite={
            index:this.index,
            position:this.position,
            direction:this.direction,
            gridPos:this.gridPos,
            width:this.width,
            height:this.height,
            base:{position:this.base.position,width:this.base.width,height:this.base.height},
            type:this.type,
            redundant:this.redundant,
            removeMark:this.removeMark,
            item:this.item==-1?-1:this.item.save()
        }
        switch(this.name){
            case 'Crate': case 'Option':
                composite.contain=this.contain
            break
            case 'Blueprint':
            case 'Blueprint Cabinet': case 'Upgrade Cabinet': case 'Discount Cabinet': case 'Generator Cabinet':
                composite.contain=this.contain
                composite.cost=this.cost
            break
            case 'Copy Cabinet':
                composite.contain=this.contain
                composite.cost=this.cost
                composite.contain2=this.contain2
                composite.cost2=this.cost2
            break
            case 'Dining Table': case 'Fancy Table': case 'Small Table': case 'Metal Table': case 'Simple Table':
                composite.occupied=this.occupied
                composite.occupants=[]
                this.occupants.forEach(occupant=>composite.occupants.push(occupant.index))
                composite.operation=this.operation
                composite.orderPhase=this.orderPhase
                composite.patience=this.patience
                composite.double=false
            break
            case 'Frozen Prep Station':
                composite.items=this.items
            break
            case 'Ice Cream':
                composite.close=this.close
            break
        }
        switch(this.name){
            case 'Starter Plates': case 'Plates': case 'Large Plates':
            case 'Dish Rack': case 'Large Dish Rack':
                composite.plates=this.plates
                composite.base.plates=this.base.plates
            break
            case 'Starter Trash Bin': case 'Trash Bin': case 'Compost Bin': case 'Large Trash Bin':
                composite.trash=this.trash
                composite.base.trash=this.base.trash
            break
            case 'Dining Table': case 'Fancy Table': case 'Small Table': case 'Metal Table': case 'Simple Table':
                composite.plates=[]
                this.plates.forEach(plate=>composite.plates.push(plate.save()))
            break
            case 'Wash Basin':
                composite.plates=this.plates
                composite.base.plates=this.base.plates
                composite.washed=this.washed
            break
            case 'Dishwasher':
                composite.plates=this.plates
                composite.base.plates=this.base.plates
                composite.washed=this.washed
                composite.cycle=this.cycle
            break
            case 'Prep Station': case 'Frozen Prep Station': case 'Silo':
            case 'Breadsticks': case 'Cutlery':
            case 'Ketchup': case 'Mustard':
                composite.items=this.items
                composite.base.items=this.base.items
            break
            case 'Stack Station':
                composite.items=[]
                this.items.forEach(item=>composite.items.push(item.save()))
            break
            case 'Oven': case 'Fast Oven':
                composite.close=this.close
            break
            case 'Microwave': case 'Coffee Machine': case 'Waffle Iron':
                composite.cycle=this.cycle
            break
            case 'Pots':
                composite.pots=this.pots
                composite.base.pots=this.base.pots
            break
            case 'Pans':
                composite.pans=this.pans
                composite.base.pans=this.base.pans
            break
            case 'Boards':
                composite.boards=this.boards
                composite.base.boards=this.base.boards
            break
        }
        return composite
    }
    load(composite){
        this.type=composite.type
        this.initialValues()
        this.index=composite.index
        this.position=composite.position
        this.direction=composite.direction
        this.gridPos=composite.gridPos
        this.width=composite.width
        this.height=composite.height
        this.base.position=composite.base.position
        this.base.width=composite.base.width
        this.base.height=composite.base.height
        this.redundant=composite.redundant
        this.removeMark=composite.removeMark
        if(composite.item==-1){
            this.item=-1
        }else{
            this.item=new item(this.layer,this.parent,0,0,0)
            this.item.load(composite.item)
        }
        switch(this.name){
            case 'Crate': case 'Option':
                this.contain=composite.contain
            break
            case 'Blueprint':
            case 'Blueprint Cabinet': case 'Upgrade Cabinet': case 'Discount Cabinet': case 'Generator Cabinet':
                this.contain=composite.contain
                this.cost=composite.cost
            break
            case 'Copy Cabinet':
                this.contain=composite.contain
                this.cost=composite.cost
                this.contain2=composite.contain2
                this.cost2=composite.cost2
            break
            case 'Dining Table': case 'Fancy Table': case 'Small Table': case 'Metal Table': case 'Simple Table':
                this.occupied=composite.occupied
                this.occupants=composite.occupants
                this.operation=composite.operation
                this.orderPhase=composite.orderPhase
                this.patience=composite.patience
                this.double=composite.double
                if(this.name=='Small Table'){
                    this.radius=(this.width+this.height)/4
                }
            break
            case 'Frozen Prep Station':
                this.items=composite.items
            break
            case 'Ice Cream':
                this.close=composite.close
            break
            case 'Laborer':
                this.player.position.x=this.position.x
                this.player.position.y=this.position.y
                this.radius=(this.width+this.height)/4
            break
            case 'Trash Can': case 'Flour': case 'Nuts': case 'Sugar': case 'Potatoes': case 'Bonito': case 'Cocoa Powder': case 'Miso': case 'Rice':
                this.radius=(this.width+this.height)/4
            break
        }
        switch(this.name){
            case 'Starter Plates': case 'Plates': case 'Large Plates':
            case 'Dish Rack': case 'Large Dish Rack':
                this.plates=composite.plates
                this.base.plates=composite.base.plates
            break
            case 'Starter Trash Bin': case 'Trash Bin': case 'Compost Bin': case 'Large Trash Bin':
                this.trash=composite.trash
                this.base.trash=composite.base.trash
            break
            case 'Dining Table': case 'Fancy Table': case 'Small Table': case 'Metal Table': case 'Simple Table':
                this.plates=[]
                composite.plates.forEach(plate=>{this.plates.push(new item(this.layer,this.parent,0,0,0));this.plates.push(plate.save())})
            break
            case 'Wash Basin':
                this.plates=composite.plates
                this.base.plates=composite.base.plates
                this.washed=composite.washed
            break
            case 'Dishwasher':
                this.plates=composite.plates
                this.base.plates=composite.base.plates
                this.washed=composite.washed
                this.cycle=composite.cycle
            break
            case 'Prep Station': case 'Frozen Prep Station': case 'Silo':
            case 'Breadsticks': case 'Cutlery':
            case 'Ketchup': case 'Mustard':
                this.items=composite.items
                this.base.items=composite.base.items
            break
            case 'Stack Station':
                this.items=[]
                composite.items.forEach(item=>{this.items.push(new item(this.layer,this.parent,0,0,0));this.items.push(item.save())})
            break
            case 'Oven': case 'Fast Oven':
                this.close=composite.close
            break
            case 'Microwave': case 'Coffee Machine': case 'Waffle Iron':
                this.cycle=composite.cycle
            break
            case 'Pots':
                this.pots=composite.pots
                this.base.pots=composite.base.pots
            break
            case 'Pans':
                this.pans=composite.pans
                this.base.pans=composite.base.pans
            break
            case 'Boards':
                this.boards=composite.boards
                this.base.boards=composite.base.boards
            break
        }
    }
    loadFollow(){
        switch(this.name){
            case 'Dining Table': case 'Fancy Table': case 'Small Table': case 'Metal Table': case 'Simple Table':
                for(let a=0,la=this.occupants.length;a<la;a++){
                    for(let b=0,lb=this.parent.entities.players.length;b<lb;b++){
                        if(this.occupants[a]==this.parent.entities.players[b].index){
                            this.occupants[a]=this.parent.entities.players[b]
                            break
                        }
                    }
                }
            break
        }
    }
    initialValues(){
        this.mover=false
        //NOT whos
        this.name=types.wall[this.type].name
        if(this.width<0){
            this.width=types.wall[this.type].width
            this.height=types.wall[this.type].height
        }
        this.spec=types.wall[this.type].spec
        this.edit=types.wall[this.type].edit
        this.level=types.wall[this.type].level
        if(this.spec.includes(1)){
            this.provide=types.wall[this.type].provide
        }
        this.direction={main:0,goal:0}
        this.base.width=this.width
        this.base.height=this.height
        this.item=-1
        this.buff=[1]
        switch(this.name){
            case 'Sidewalk': case 'Floor': case 'Kitchen Floor':
                this.colliders.main=[]
            break
            case 'High Wall':
                this.boundary=[
                    [{x:this.position.x-this.width/2,y:this.position.y-this.height/2},{x:this.position.x-this.width/2,y:this.position.y+this.height/2}],
                    [{x:this.position.x-this.width/2,y:this.position.y-this.height/2},{x:this.position.x+this.width/2,y:this.position.y-this.height/2}],
                    [{x:this.position.x+this.width/2,y:this.position.y+this.height/2},{x:this.position.x-this.width/2,y:this.position.y+this.height/2}],
                    [{x:this.position.x+this.width/2,y:this.position.y+this.height/2},{x:this.position.x+this.width/2,y:this.position.y-this.height/2}]
                ]
            break
            case 'Trash Can': case 'Flour': case 'Nuts': case 'Sugar': case 'Potatoes': case 'Bonito': case 'Cocoa Powder': case 'Miso': case 'Rice':
                this.radius=(this.width+this.height)/4
            break
            case 'Crate':
                this.contain=0
                this.animSet={contain:0}
            break
            case 'Blueprint':
                this.colliders.main=[]
                this.contain=0
                this.animSet={contain:0,desc:0}
                this.cost=types.wall[this.contain].cost
            break
            case 'Option':
                this.colliders.main=[]
                this.contain=0
                this.animSet={contain:0}
            break
            case 'Displayer':
                this.colliders.main=[]
                this.displayItem=[]
                let set=dev.display
                for(let a=0,la=set.length;a<la;a++){
                    this.displayItem.push(this.generateItem(set[a]))
                }
            break
            case 'Blueprint Cabinet': case 'Upgrade Cabinet': case 'Discount Cabinet': case 'Generator Cabinet':
                this.contain=-1
                this.cost=0
            break
            case 'Copy Cabinet':
                this.contain=-1
                this.cost=0
                this.contain2=-1
                this.cost2=0
            break
            case 'Counter': case 'Freezer': case 'Portioning Board':
            case 'Tin': case 'Tray': case 'Donut Tray': case 'Cupcake Stand':
                this.speed=[1,1]
            break
            case 'Cutting Board':
                this.speed=[3,1]
            break
            case 'Rolling Board':
                this.speed=[1,3]
            break
            case 'Swiss Army Board':
                this.speed=[3,3]
            break
            case 'Mixer':
                this.speed=[1,1,0.25]
            break
            case 'Fast Mixer':
                this.speed=[1,1,0.5]
            break
            case 'Heated Mixer':
                this.speed=[1,1,0.25,0.5]
            break
            case 'Conveyor Mixer':
                this.speed=[1,1,0.25]
                this.activating=0
                this.anim=0
                this.handLen=48
            break
            case 'Levitating Counter':
                this.speed=[1,1]
                this.colliders.main=[]
            break
            case 'Starter Plates': case 'Plates': case 'Large Plates':
            case 'Pots': case 'Pans': case 'Boards':
            case 'Dish Rack': case 'Large Dish Rack':
            case 'Starter Trash Bin': case 'Trash Bin': case 'Large Trash Bin': case 'Compost Bin':
            case 'Stack Station': case 'Silo':
                this.animSet={num:0}
            break
            case 'Starter Hob':
            case 'Starter Sink': case 'Rinsing Sink':
                this.speed=0.75
            break
            case 'Hob': case 'Safe Hob': case 'Override Hob':
            case 'Sink': case 'Soaking Sink':
                this.speed=1
            break
            case 'Fast Hob':
                this.speed=1.5
            break
            case 'Power Sink':
                this.speed=2
            break
            case 'Oven':
                this.speed=2
                this.animSet={close:1}
            break
            case 'Fast Oven':
                this.speed=3
                this.animSet={close:1}
            break
            case 'Microwave':
                this.speed=1/300
                this.animSet={close:0}
            break
            case 'Wash Basin':
                this.speed=0.4
                this.animSet={num:0}
            break
            case 'Dishwasher':
                this.speed=0.2
                this.animSet={num:0,close:0}
            break
            case 'Dining Table': case 'Fancy Table': case 'Small Table': case 'Metal Table': case 'Simple Table':
                this.occupied=false
                this.occupants=[]
                this.operation={phase:0,timer:0,timerCap:0,condiment:false,thinkMult:1}
                this.orderPhase=0
                this.animSet={num:0,phase:[0,0,0,0,0,0]}
                this.patience={main:0,base:0,mem:0,restore:0}
                this.double=false
                if(this.name=='Small Table'){
                    this.radius=(this.width+this.height)/4
                }
            break
            case 'Frozen Prep Station':
                this.items=0
            break
            case 'Fish': case 'Meat': case 'Lettuce': case 'Tomatoes': case 'Cheese': case 'Onions': case 'Nuts': case 'Hot Dogs': case 'Hot Dog Buns': case 'Noodles':
            case 'Eggs': case 'Chocolate': case 'Milk': case 'Fish Fillet': case 'Spiny Fish': case 'Crabs': case 'Bone Meat': case 'Thick Meat': case 'Apples': case 'Garlic':
            case 'Broccoli': case 'Butter': case 'Pasta Sheet': case 'Cherries': case 'Lemons': case 'Soybeans': case 'Macaroni': case 'Cinnamon': case 'Peppers': case 'Chicken':
            case 'Mozzarella': case 'Basil': case 'Patties': case 'Burger Buns': case 'Pumpkins': case 'Lobster': case 'Bacon': case 'Pickles': case 'Sprinkles':
                this.displayItem=this.generateItem(this.provide)
            break
            case 'Coffee Machine':
                this.animSet={cycle:0}
            break
            case 'Waffle Iron':
                this.speed=1/120
                this.animSet={close:0}
            break
            case 'Breadsticks': case 'Cutlery': case 'Ketchup': case 'Mustard':
                switch(this.name){
                    case 'Breadsticks':
                        this.provide='Breadsticks'
                    break
                    case 'Cutlery':
                        this.provide='Cutlery'
                    break
                    case 'Ketchup':
                        this.provide='Ketchup'
                    break
                    case 'Mustard':
                        this.provide='Mustard'
                    break
                }
                this.displayItem=this.generateItem(this.provide)
                this.position.y-=12
            break
            case 'Ice Cream':
                this.animSet={close:0}
                this.close=false
            break
            case 'Booking Desk':
                this.position.y-=6
            break
            case 'Laborer':
                this.radius=(this.width+this.height)/4
                this.player=new player(this.layer,this.parent,-1,this.position.x,this.position.y,-1,{color:5})
                this.player.fade.main=1
                this.speed=1
            break
            case 'Grabber':
                this.activating=0
                this.anim=48
                this.handLen=[48,48]
                this.speed=[1,1]
                this.buff=[1,1]
            break
            case 'Levitating Grabber':
                this.activating=0
                this.anim=48
                this.handLen=[48,48]
                this.speed=[1,1]
                this.buff=[1,1]
                this.colliders.main=[]
            break
            case 'Combiner':
                this.activating=0
                this.anim=0
                this.handLen=48
                this.speed=[1,1]
                this.buff=[1,1]
            break
            case 'Portioner':
                this.activating=0
                this.anim=0
                this.handLen=48
                this.speed=[1,1,0.25]
                this.buff=[1,1]
            break
            case 'Gasser':
                this.handLen=48
                this.position.y-=8
            break
        }
        this.reset()
    }
    reset(){
        if(this.name!='Blueprint Cabinet'&&this.name!='Upgrade Cabinet'&&this.name!='Discount Cabinet'&&this.name!='Generator Cabinet'&&this.name!='Copy Cabinet'&&this.name!='Freezer'&&this.name!='Frozen Prep Station'){
            this.item=-1
        }
        switch(this.name){
            case 'Blueprint': case 'Option':
                this.item=this.generateItem('Purchase Proxy')
                this.item.position.y=-11
            break
            case 'Upgrade Cabinet':
                if(this.contain!=-1&&types.wall[this.contain].upgrade.length>0){
                    let preCost=this.cost/types.wall[this.contain].cost
                    this.contain=findName(randin(types.wall[this.contain].upgrade),types.wall)
                    this.cost=round(types.wall[this.contain].cost*preCost)
                }
            break
            case 'Discount Cabinet':
                this.cost=ceil(this.cost/2)
            break
            case 'Copy Cabinet':
                if(this.contain!=-1){
                    this.contain2=this.contain
                    this.cost2=this.cost
                }
            break
            case 'Starter Plates':
                this.plates=4
                this.base.plates=4
                this.item=this.generateItem('Plate')
            break
            case 'Plates':
                this.plates=8
                this.base.plates=8
                this.item=this.generateItem('Plate')
            break
            case 'Large Plates':
                this.plates=12
                this.base.plates=12
                this.item=this.generateItem('Plate')
            break
            case 'Dish Rack':
                this.plates=0
                this.base.plates=4
            break
            case 'Large Dish Rack':
                this.plates=0
                this.base.plates=8
            break
            case 'Starter Trash Bin':
                this.trash=0
                this.base.trash=3
            break
            case 'Trash Bin': case 'Compost Bin':
                this.trash=0
                this.base.trash=5
            break
            case 'Large Trash Bin':
                this.trash=0
                this.base.trash=10
            break
            case 'Dining Table': case 'Fancy Table': case 'Small Table': case 'Metal Table': case 'Simple Table':
                this.plates=[]
            break
            case 'Wash Basin':
                this.plates=0
                this.base.plates=4
                this.washed=false
            break
            case 'Dishwasher':
                this.plates=0
                this.base.plates=4
                this.washed=false
                this.cycle=0
            break
            case 'Prep Station':
                this.items=0
                this.base.items=4
            break
            case 'Frozen Prep Station':
                this.base.items=4
            break
            case 'Stack Station':
                this.items=[]
                this.base.items=4
            break
            case 'Silo':
                this.items=0
                this.base.items=10
            break
            case 'Oven': case 'Fast Oven':
                this.close=true
            break
            case 'Microwave': case 'Coffee Machine': case 'Waffle Iron':
                this.cycle=0
            break
            case 'Breadsticks': case 'Cutlery':
                this.items=4
                this.base.items=4
            break
            case 'Ketchup': case 'Mustard':
                this.items=3
                this.base.items=3
            break
            case 'Pots':
                this.pots=3
                this.base.pots=3
                this.item=this.generateItem('Pot')
            break
            case 'Pans':
                this.pans=3
                this.base.pans=3
                this.item=this.generateItem('Pan')
            break
            case 'Boards':
                this.boards=3
                this.base.boards=3
                this.item=this.generateItem('Board')
            break
            case 'Tin':
                this.item=this.generateItem('Tin')
            break
            case 'Tray':
                this.item=this.generateItem('Tray')
            break
            case 'Donut Tray':
                this.item=this.generateItem('Donut Tray')
            break
            case 'Cupcake Stand':
                this.item=this.generateItem('Cupcake Stand')
            break
            case 'Booking Desk':
                this.item=this.generateItem('Purchase Proxy')
                this.item.position.y=-11
            break
            case 'Buff Floor':
                this.timer.spawn=0
                this.flash=[]
            break
        }
    }
    preBeginDay(){
        this.buff[0]=1
        switch(this.name){
            case 'Starter Hob': case 'Hob': case 'Fast Hob': case 'Safe Hob': case 'Override Hob':
            case 'Oven': case 'Fast Oven': case 'Microwave': case 'Waffle Iron':
                if(this.parent.operation.cardManager.hasCard('Hot Stuff')){
                    this.buff[0]*=1.5
                }
            break
        }
    }
    beginDay(){
        let hand
        switch(this.name){
            case 'Grabber': case 'Levitating Grabber':
                this.handLen=[48,48]
                hand=[
                    {position:{x:this.position.x+lsin(this.direction.main)*this.handLen[0],y:this.position.y-lcos(this.direction.main)*this.handLen[0]}},
                    {position:{x:this.position.x-lsin(this.direction.main)*this.handLen[1],y:this.position.y+lcos(this.direction.main)*this.handLen[1]}}
                ]
                for(let a=0,la=this.parent.entities.walls[0].length;a<la;a++){
                    if(this.parent.entities.walls[0][a].name=='High Wall'){
                        let obj=this.parent.entities.walls[0][a]
                        for(let b=0,lb=obj.boundary.length;b<lb;b++){
                            for(let c=0,lc=hand.length;c<lc;c++){
                                if(intersect(this.position,hand[c].position,obj.boundary[b][0],obj.boundary[b][1])){
                                    let point=intersectKey(this.position,hand[c].position,obj.boundary[b][0],obj.boundary[b][1])
                                    if(dist(this.position.x,this.position.y,point.x,point.y)<this.handLen[c]){
                                        this.handLen[c]=dist(this.position.x,this.position.y,point.x,point.y)
                                        hand[c]={position:{x:this.position.x+lsin(this.direction.main)*this.handLen[c]*(1-c*2),y:this.position.y-lcos(this.direction.main)*this.handLen[c]*(1-c*2)}}
                                    }
                                }
                            }
                        }
                    }
                }
            break
            case 'Combiner': case 'Portioner': case 'Conveyor Mixer':
                this.handLen=48
                hand={position:{x:this.position.x-lsin(this.direction.main)*this.handLen,y:this.position.y+lcos(this.direction.main)*this.handLen}}
                for(let a=0,la=this.parent.entities.walls[0].length;a<la;a++){
                    if(this.parent.entities.walls[0][a].name=='High Wall'){
                        let obj=this.parent.entities.walls[0][a]
                        for(let b=0,lb=obj.boundary.length;b<lb;b++){
                            if(intersect(this.position,hand.position,obj.boundary[b][0],obj.boundary[b][1])){
                                let point=intersectKey(this.position,hand.position,obj.boundary[b][0],obj.boundary[b][1])
                                if(dist(this.position.x,this.position.y,point.x,point.y)<this.handLen){
                                    this.handLen=dist(this.position.x,this.position.y,point.x,point.y)
                                    hand={position:{x:this.position.x-lsin(this.direction.main)*this.handLen,y:this.position.y+lcos(this.direction.main)*this.handLen}}
                                }
                            }
                        }
                    }
                }
            break
            case 'Gasser':
                this.handLen=48
                hand={position:{x:this.position.x+lsin(this.direction.main)*this.handLen,y:this.position.y-lcos(this.direction.main)*this.handLen}}
                for(let a=0,la=this.parent.entities.walls[0].length;a<la;a++){
                    if(this.parent.entities.walls[0][a].name=='High Wall'){
                        let obj=this.parent.entities.walls[0][a]
                        for(let b=0,lb=obj.boundary.length;b<lb;b++){
                            if(intersect(this.position,hand.position,obj.boundary[b][0],obj.boundary[b][1])){
                                let point=intersectKey(this.position,hand.position,obj.boundary[b][0],obj.boundary[b][1])
                                if(dist(this.position.x,this.position.y,point.x,point.y)<this.handLen){
                                    this.handLen=dist(this.position.x,this.position.y,point.x,point.y)
                                    hand={position:{x:this.position.x+lsin(this.direction.main)*this.handLen,y:this.position.y-lcos(this.direction.main)*this.handLen}}
                                }
                            }
                        }
                    }
                }
                for(let a=0,la=this.parent.entities.walls.length;a<la;a++){
                    for(let b=0,lb=this.parent.entities.walls[a].length;b<lb;b++){
                        let obj=this.parent.entities.walls[a][b]
                        if(obj!=this&&obj.checkIn(0,hand)){
                            obj.buff[0]*=1.5
                            if(obj.name==`Laborer`){
                                obj.removeMark=true
                            }
                        }
                    }
                }
            break
        }
    }
    endDay(){
        switch(this.name){
            case 'Generator Cabinet':
                if(this.contain==-1){
                    this.contain=this.parent.operation.blueprintManager.getOptions(1,[floor(random(0.5,2.25))])
                    this.cost=types.wall[this.contain].cost
                }
            break
        }
    }
    combiner(){
        return !this.mover&&this.name!='Sidewalk'&&this.name!='Floor'&&this.name!='Kitchen Floor'
    }
    ladder(step,other){
        switch(step){
            case 0:
                this.redundant=[false,false,false,false]
                //checks redundant
                if(this.combiner()){
                    for(let a=0,la=other.length;a<la;a++){
                        if(other[a].combiner()){
                            if(near(this.position.x,other[a].position.x)&&other[a].width>=this.width&&near(this.position.y+this.height/2,other[a].position.y-other[a].height/2)){
                                this.redundant[0]=true
                            }
                            if(near(this.position.x,other[a].position.x)&&other[a].width>=this.width&&near(this.position.y-this.height/2,other[a].position.y+other[a].height/2)){
                                this.redundant[1]=true
                            }
                            if(near(this.position.x+this.width/2,other[a].position.x-other[a].width/2)&&other[a].height>=this.height&&near(this.position.y,other[a].position.y)){
                                this.redundant[2]=true
                            }
                            if(near(this.position.x-this.width/2,other[a].position.x+other[a].width/2)&&other[a].height>=this.height&&near(this.position.y,other[a].position.y)){
                                this.redundant[3]=true
                            }
                        }
                    }
                }
            break
        }
    }
    generateItem(name){
        return name==''?-1:new item(this.layer,this.parent,0,0,findName(name,types.item))
    }
    generateItemType(type){
        return new item(this.layer,this.parent,0,0,type)
    }
    copySelfItem(){
        let result=new item(this.layer,this.parent,0,0,this.item.type)
        result.portions=this.item.portions
        return result
    }
    table(){
        return this.name=='Dining Table'||this.name=='Fancy Table'||this.name=='Small Table'||this.name=='Metal Table'||this.name=='Simple Table'
    }
    occupy(occupier){
        this.occupants=[]
        this.operation.phase=0
        this.operation.timer=0
        this.occupied=true
        for(let a=0,la=this.parent.entities.players.length;a<la;a++){
            if(this.parent.entities.players[a].groupIndex==occupier.groupIndex){
                this.occupants.push(this.parent.entities.players[a])
            }
        }
        this.orderPhase=0
        let turn=random(0,360)
        for(let a=0,la=this.occupants.length;a<la;a++){
            this.occupants[a].oldFollow=this.occupants[a].follow
            this.occupants[a].follow=this
            this.occupants[a].mode=2
            this.occupants[a].speed*=(1-a/la*0.5)
            this.occupants[a].angle=la==1?-1:turn+a/la*360
        }
        this.double=false
    }
    makeOrders(){
        if(this.orderPhase==0&&this.parent.operation.dishManager.obj[1].length==0){
            this.orderPhase=1
        }
        if(this.orderPhase==1&&this.parent.operation.dishManager.obj[0].length==0){
            this.orderPhase=2
        }
        if(this.orderPhase==2&&this.parent.operation.dishManager.obj[3].length==0){
            this.orderPhase=3
        }
        if(this.orderPhase>=3){
            this.occupied=false
            for(let a=0,la=this.occupants.length;a<la;a++){
                this.occupants[a].fade.trigger=false
            }
            this.operation.phase=0
        }else{
            let chosen=floor(random(0,this.occupants.length))
            let firstOrder=[]
            let ordered=false
            for(let a=0,la=this.occupants.length;a<la;a++){
                this.occupants[a].makeOrder(this.orderPhase,this.parent.operation.dishManager,a==chosen,this.name,firstOrder)
                if(this.occupants[a].order.length>0){
                    if(firstOrder.length==0){
                        for(let b=0,lb=this.occupants[a].order.length;b<lb;b++){
                            firstOrder.push([this.occupants[a].order[b].name,this.occupants[a].paying[b]])
                        }
                    }else if(firstOrder.length==1&&this.occupants[a].order.length==2){
                        firstOrder.push([this.occupants[a].order[1].name,this.occupants[a].paying[1]])
                    }
                    ordered=true
                }
            }
            if(ordered){
                this.operation.condiment=false
                this.operation.phase=1
                this.operation.timer=0
                this.operation.thinkMult=this.parent.operation.cardManager.hasCard('QR Code Menus')?random(1,5):1
            }else{
                this.orderPhase++
                this.makeOrders()
            }
        }
    }
    takeOrder(){
        if(this.operation.phase==2){
            this.operation.phase=3
            this.patience.mem=this.patience.main/this.patience.base*0.5
            this.patience.main=7200
            this.patience.base=7200
            this.occupants.forEach(occupant=>occupant.revealOrder())
        }
    }
    move(x,y){
        this.velocity.x=x
        this.velocity.y=y
        this.position.x+=x
        this.position.y+=y
        this.bounder.position.x+=x
        this.bounder.position.y+=y
        for(let a=0,la=this.boundary.length;a<la;a++){
            for(let b=0,lb=this.boundary[a].length;b<lb;b++){
                for(let c=0,lc=this.boundary[a][b].length;c<lc;c++){
                    this.boundary[a][b][c].x+=x
                    this.boundary[a][b][c].y+=y
                }
            }
        }
    }
    rotate(){
        this.direction.goal+=90
        let hold=this.height
        this.height=this.width
        this.width=hold
        switch(this.name){
            case 'Breadsticks': case 'Cutlery': case 'Ketchup': case 'Mustard': case 'Booking Desk':
                this.position.x=this.base.position.x+lsin(this.direction.goal)*12
                this.position.y=this.base.position.y-lcos(this.direction.goal)*12
            break
            case 'Gasser':
                this.position.x=this.base.position.x+lsin(this.direction.goal)*8
                this.position.y=this.base.position.y-lcos(this.direction.goal)*8
            break
        }
    }
    rotateFast(){
        this.direction.main+=90
        this.rotate()
    }
    getItemProcessVisible(){
        return this.item==-1?false:this.item.processVisible
    }
    display(level,layer=this.layer){
        switch(level){
            case -1:
                if(this.colliders.main.length>0){
                    layer.push()
                    layer.translate(this.position.x+this.offset.position.x,this.position.y+this.offset.position.y)
                    layer.noFill()
                    layer.stroke(0,255,100,this.fade.main)
                    layer.strokeWeight(4)
                    if(!this.redundant[0]){
                        layer.line(-this.width/2+2,this.height/2-2,this.width/2-2,this.height/2-2)
                    }
                    if(!this.redundant[1]){
                        layer.line(-this.width/2+2,-this.height/2+2,this.width/2-2,-this.height/2+2)
                    }
                    if(!this.redundant[2]){
                        layer.line(this.width/2-2,-this.height/2+2,this.width/2-2,this.height/2-2)
                    }
                    if(!this.redundant[3]){
                        layer.line(-this.width/2+2,-this.height/2+2,-this.width/2+2,this.height/2-2)
                    }
                    layer.pop()
                }
            break
            case 0:
                layer.push()
                switch(this.name){
                    case 'Booking Desk': case 'Breadsticks': case 'Cutlery': case 'Ketchup': case 'Mustard':
                        layer.translate(this.base.position.x+this.offset.position.x,this.base.position.y+this.offset.position.y)
                    break
                    default:
                        layer.translate(this.position.x+this.offset.position.x,this.position.y+this.offset.position.y)
                    break
                }
                layer.rotate(this.direction.main)
                layer.noStroke()
                switch(this.name){
                    case '':
                        layer.fill(100,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height)
                    break
                    case 'Sidewalk':
                        layer.fill(130,120,110,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,5)
                    break
                    case 'Floor':
                        layer.fill(160,150,140,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,5)
                    break
                    case 'Kitchen Floor':
                        layer.fill(165,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,5)
                        layer.fill(150,150,180,this.fade.main)
                        for(let a=0,la=round(this.base.width/this.parent.tileset[0]*4);a<la;a++){
                            for(let b=0,lb=round(this.base.height/this.parent.tileset[1]*4);b<lb;b++){
                                if((a+b)%2==0){
                                    layer.rect(this.base.width*(-0.5+(a+0.5)/la),this.base.height*(-0.5+(b+0.5)/lb),this.parent.tileset[0]*0.25,this.parent.tileset[1]*0.25)
                                }
                            }
                        }
                    break
                    case 'High Wall':
                        layer.fill(100,90,90,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,3)
                    break
                    case 'Wall':
                        let width=this.base.width
                        let height=this.base.height
                        layer.fill(120,70,60,this.fade.main)
                        layer.stroke(120,70,60,this.fade.main)
                        layer.strokeWeight(4)
                        layer.strokeJoin(ROUND)
                        layer.beginShape()
                        if(!(this.width>this.height&&this.gridPos[0]>=1&&this.gridPos[0]<this.parent.grid.length-1&&this.gridPos[1]>=0&&this.parent.grid[this.gridPos[0]-1][this.gridPos[1]-1]==1&&this.parent.grid[this.gridPos[0]+1][this.gridPos[1]-1]==1)){
                            layer.vertex(-width/2,height/2-4)
                            layer.vertex(-width/2,-height/2+4)
                        }
                        if(!(this.height>this.width&&this.gridPos[0]>=1&&this.gridPos[1]>=0&&this.gridPos[1]<this.parent.grid[0].length-1&&this.parent.grid[this.gridPos[0]-1][this.gridPos[1]-1]==1&&this.parent.grid[this.gridPos[0]-1][this.gridPos[1]+1]==1)){
                            layer.vertex(-width/2+4,-height/2)
                            layer.vertex(width/2-4,-height/2)
                        }
                        if(!(this.width>this.height&&this.gridPos[0]>=0&&this.gridPos[0]<this.parent.grid.length-1&&this.gridPos[1]<this.parent.grid[0].length-1&&this.parent.grid[this.gridPos[0]-1][this.gridPos[1]+1]==1&&this.parent.grid[this.gridPos[0]+1][this.gridPos[1]+1]==1)){
                            layer.vertex(width/2,-height/2+4)
                            layer.vertex(width/2,height/2-4)
                        }
                        if(!(this.height>this.width&&this.gridPos[0]<this.parent.grid.length-1&&this.gridPos[1]>=0&&this.gridPos[1]<this.parent.grid[0].length-1&&this.parent.grid[this.gridPos[0]+1][this.gridPos[1]-1]==1&&this.parent.grid[this.gridPos[0]+1][this.gridPos[1]+1]==1)){
                            layer.vertex(width/2-4,height/2)
                            layer.vertex(-width/2+4,height/2)
                        }
                        layer.endShape(CLOSE)
                        layer.strokeJoin(MITER)
                    break
                    case 'Trash Can':
                        for(let a=0,la=4;a<la;a++){
                            layer.fill(140+a*10,this.fade.main)
                            layer.ellipse(0,0,this.radius*(2-a*0.3))
                        }
                        layer.fill(120,this.fade.main)
                        layer.rect(0,0,this.radius*0.75,this.radius*0.15,2)
                    break
                    case 'Crate':
                        layer.fill(180,120,60,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height)
                        layer.fill(190,135,80,this.fade.main)
                        layer.rect(0,0,this.base.width*0.8,this.base.height*0.8)
                        layer.fill(160,100,40,this.fade.main)
                        layer.quad(-this.base.width*0.4,this.base.height*0.1,-this.base.width*0.4,this.base.height*0.25,this.base.width*0.4,-this.base.height*0.1,this.base.width*0.4,-this.base.height*0.25)
                    break
                    case 'Blueprint':
                        layer.fill(42,89,163,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height)
                        layer.noFill()
                        layer.stroke(92,127,182,this.fade.main)
                        layer.strokeWeight(1)
                        for(let a=0,la=4;a<la;a++){
                            layer.line((this.base.width-3)*(-0.5+(a+1)/(la+1)),-this.base.height/2+1.5,(this.base.width-3)*(-0.5+(a+1)/(la+1)),this.base.height/2-1.5)
                            layer.line(-this.base.width/2+1.5,(this.base.height-3)*(-0.5+(a+1)/(la+1)),this.base.width/2-1.5,(this.base.height-3)*(-0.5+(a+1)/(la+1)))
                        }
                        layer.stroke(240,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(240,this.fade.main)
                        layer.noStroke()
                        layer.textSize(types.wall[this.contain].blueprint[1])
                        layer.text(types.wall[this.contain].blueprint[0],0,0,this.base.width-5)
                    break
                    case 'Option':
                        layer.fill(200,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,6)
                        layer.stroke(240,this.fade.main)
                        layer.strokeWeight(1)
                        layer.line(-this.base.width/2+1.5,-this.base.height/2+6,-this.base.width/2+1.5,this.base.height/2-6)
                        layer.line(this.base.width/2-1.5,-this.base.height/2+6,this.base.width/2-1.5,this.base.height/2-6)
                        layer.line(-this.base.width/2+6,-this.base.height/2+1.5,this.base.width/2-6,-this.base.height/2+1.5)
                        layer.line(-this.base.width/2+6,this.base.height/2-1.5,this.base.width/2-6,this.base.height/2-1.5)
                        layer.fill(0,this.fade.main)
                        layer.noStroke()
                        layer.textSize(7.5)
                        layer.text(['Begin','Practice','Reroll','End Practice'][this.contain],0,0,this.base.width-5)
                    break
                    case 'Displayer':
                        for(let a=0,la=this.displayItem.length;a<la;a++){
                            this.displayItem[a].fade.main=this.fade.main
                            this.displayItem[a].display(0)
                            layer.translate(48,0)
                            if(a%10==9){
                                layer.translate(-480,48)
                            }
                        }
                    break
                    case 'Upgrade Kit':
                        layer.fill(200,140,60,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height)
                        layer.fill(180,120,40,this.fade.main)
                        layer.rect(0,0,this.base.width-6,this.base.height-6)
                        layer.fill(120,110,100,this.fade.main)
                        regPoly(layer,0,0,6,8,8,0)
                        layer.fill(200,this.fade.main)
                        layer.rect(0,0,1.5,7.5)
                        layer.rect(0,0,7.5,1.5)
                    break
                    case 'Drill Kit':
                        layer.fill(200,140,60,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height)
                        layer.fill(180,120,40,this.fade.main)
                        layer.rect(0,0,this.base.width-6,this.base.height-6)
                        layer.fill(120,110,100,this.fade.main)
                        regPoly(layer,0,0,6,8,8,0)
                        for(let a=0,la=6;a<la;a++){
                            layer.fill(80-a%2*20,this.fade.main)
                            layer.ellipse(0,0,11-a*2)
                        }
                    break
                    case 'Deconstruction Kit':
                        layer.fill(200,140,60,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height)
                        layer.fill(180,120,40,this.fade.main)
                        layer.rect(0,0,this.base.width-6,this.base.height-6)
                        layer.fill(120,110,100,this.fade.main)
                        regPoly(layer,0,0,6,8,8,0)
                        layer.fill(42,89,163,this.fade.main)
                        layer.rect(0,0,9,9)
                        layer.noFill()
                        layer.strokeWeight(1)
                        layer.stroke(240,this.fade.main)
                        layer.rect(0,0,6,6)
                    break
                    case 'Sell Kit':
                        layer.fill(200,140,60,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height)
                        layer.fill(180,120,40,this.fade.main)
                        layer.rect(0,0,this.base.width-6,this.base.height-6)
                        layer.fill(120,110,100,this.fade.main)
                        regPoly(layer,0,0,6,8,8,0)
                        layer.fill(225,225,50,this.fade.main)
                        layer.rect(0,-2,3,4)
                        layer.triangle(-3,0,3,0,0,4)
                    break
                    case 'Blueprint Cabinet':
                        layer.fill(180,this.fade.main)
                        layer.rect(0,3,this.base.width-6,this.base.height-6,2)
                        layer.fill(60,140,80,this.fade.main)
                        layer.rect(0,-3,this.base.width,this.base.height-6,4)
                        layer.fill(50,120,70,this.fade.main)
                        layer.rect(0,-3,this.base.width-6,this.base.height-12,4)
                        if(this.contain>=0){
                            layer.fill(42,89,163,this.fade.main)
                            layer.rect(0,this.base.height/2-3,this.base.width-12,1.5)
                        }
                    break
                    case 'Upgrade Cabinet':
                        layer.fill(180,this.fade.main)
                        layer.rect(0,3,this.base.width-6,this.base.height-6,2)
                        layer.fill(60,140,80,this.fade.main)
                        layer.rect(0,-3,this.base.width,this.base.height-6,4)
                        layer.fill(50,120,70,this.fade.main)
                        layer.rect(0,-3,this.base.width-6,this.base.height-12,4)
                        layer.fill(200,this.fade.main)
                        layer.rect(0,-3,1.5,7.5)
                        layer.rect(0,-3,7.5,1.5)
                        if(this.contain>=0){
                            layer.fill(42,89,163,this.fade.main)
                            layer.rect(0,this.base.height/2-3,this.base.width-12,1.5)
                        }
                    break
                    case 'Discount Cabinet':
                        layer.fill(180,this.fade.main)
                        layer.rect(0,3,this.base.width-6,this.base.height-6,2)
                        layer.fill(60,140,80,this.fade.main)
                        layer.rect(0,-3,this.base.width,this.base.height-6,4)
                        layer.fill(50,120,70,this.fade.main)
                        layer.rect(0,-3,this.base.width-6,this.base.height-12,4)
                        layer.noFill()
                        layer.stroke(200,this.fade.main)
                        layer.strokeWeight(0.8)
                        layer.ellipse(0,-3,9)
                        layer.ellipse(0,-3,6)
                        if(this.contain>=0){
                            layer.noStroke()
                            layer.fill(42,89,163,this.fade.main)
                            layer.rect(0,this.base.height/2-3,this.base.width-12,1.5)
                        }
                    break
                    case 'Generator Cabinet':
                        layer.fill(180,this.fade.main)
                        layer.rect(0,3,this.base.width-6,this.base.height-6,2)
                        layer.fill(60,140,80,this.fade.main)
                        layer.rect(0,-3,this.base.width,this.base.height-6,4)
                        layer.fill(50,120,70,this.fade.main)
                        layer.rect(0,-3,this.base.width-6,this.base.height-12,4)
                        layer.noFill()
                        layer.stroke(200,this.fade.main)
                        layer.strokeWeight(0.5)
                        layer.rect(0,-3,8)
                        layer.rect(0,-3,5)
                        if(this.contain>=0){
                            layer.noStroke()
                            layer.fill(42,89,163,this.fade.main)
                            layer.rect(0,this.base.height/2-3,this.base.width-12,1.5)
                        }
                    break
                    case 'Copy Cabinet':
                        layer.fill(180,this.fade.main)
                        layer.rect(0,3,this.base.width-6,this.base.height-6,2)
                        layer.fill(60,140,80,this.fade.main)
                        layer.rect(0,-3,this.base.width,this.base.height-6,4)
                        layer.fill(50,120,70,this.fade.main)
                        layer.rect(0,-3,this.base.width-6,this.base.height-12,4)
                        layer.noFill()
                        layer.stroke(200,this.fade.main)
                        layer.strokeWeight(0.5)
                        layer.rect(-1,-4,6)
                        layer.rect(1,-2,6)
                        if(this.contain2>=0){
                            layer.noStroke()
                            layer.fill(42,89,163,this.fade.main)
                            layer.rect(0,this.base.height/2-4.25,this.base.width-12,1.5)
                            layer.rect(0,this.base.height/2-1.75,this.base.width-12,1.5)
                        }else if(this.contain>=0){
                            layer.noStroke()
                            layer.fill(42,89,163,this.fade.main)
                            layer.rect(0,this.base.height/2-3,this.base.width-12,1.5)
                        }
                    break
                    case 'Counter': case 'Tin': case 'Tray': case 'Donut Tray': case 'Cupcake Stand':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                    break
                    case 'Freezer':
                        layer.fill(180,220,240,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height)
                        layer.fill(160,200,220,this.fade.main)
                        layer.rect(0,0,this.base.width-6,this.base.height-6)
                    break
                    case 'Cutting Board':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(200,this.fade.main)
                        layer.rect(0,0,36,28,8)
                        layer.fill(240,this.fade.main)
                        layer.triangle(-14,10,-6,10,-10,-18)
                        layer.fill(80,this.fade.main)
                        layer.rect(-10,12.5,3,5)
                    break
                    case 'Rolling Board':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(200,this.fade.main)
                        layer.rect(0,0,36,28,8)
                        layer.fill(170,170,130,this.fade.main)
                        layer.rect(-10,0,6,24,3)
                        layer.ellipse(-10,-14,3,8)
                        layer.ellipse(-10,14,3,8)
                    break
                    case 'Portioning Board':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(200,this.fade.main)
                        layer.rect(0,0,36,28,8)
                        layer.fill(150,this.fade.main)
                        layer.rect(-10,0,9,24,3)
                        layer.fill(225,200,50,this.fade.main)
                        layer.stroke(225,200,50,this.fade.main)
                        layer.strokeWeight(2)
                        regTriangle(layer,-9.6,-4,2,2,30)
                        regTriangle(layer,-9.6,4,2,2,30)
                    break
                    case 'Swiss Army Board':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(200,this.fade.main)
                        layer.rect(0,0,36,28,8)
                        layer.stroke(150,this.fade.main)
                        layer.strokeWeight(2)
                        layer.line(-10,-6,-15,-2)
                        layer.line(-10,3,-5,-1)
                        layer.line(-10,6,-15,4)
                        layer.stroke(200,40,40,this.fade.main)
                        layer.strokeWeight(5)
                        layer.line(-10,-6,-10,6)
                    break
                    case 'Levitating Counter':
                        layer.strokeWeight(2)
                        layer.noFill()
                        layer.stroke(140,95,80,this.fade.main*0.5)
                        layer.quad(-this.base.width*0.3,0,0,-this.base.height*0.3,this.base.width*0.3,0,0,this.base.height*0.3)
                        layer.stroke(180,125,100,this.fade.main*0.5)
                        layer.quad(-this.base.width*0.2,0,0,-this.base.height*0.2,this.base.width*0.2,0,0,this.base.height*0.2)
                    break
                    case 'Mixer':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(200,50,50,this.fade.main)
                        layer.ellipse(0,0,30)
                        layer.fill(100,this.fade.main)
                        layer.ellipse(0,0,24)
                        layer.fill(60,this.fade.main)
                        layer.ellipse(0,0,20)
                        layer.rotate(this.timer.main*6)
                        layer.fill(180,this.fade.main)
                        layer.arc(-4.5,0,9,4,0,180)
                        layer.arc(4.5,0,9,4,-180,0)
                        layer.ellipse(0,0,2)
                    break
                    case 'Heated Mixer':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(200,50,50,this.fade.main)
                        layer.ellipse(0,0,30)
                        layer.fill(100,this.fade.main)
                        layer.ellipse(0,0,24)
                        layer.fill(60,this.fade.main)
                        layer.ellipse(0,0,20)
                        layer.rotate(this.timer.main*6)
                        layer.fill(180,this.fade.main)
                        layer.arc(-4.5,0,9,4,0,180)
                        layer.arc(4.5,0,9,4,-180,0)
                        layer.ellipse(0,0,12)
                        layer.noFill()
                        layer.stroke(40,this.fade.main)
                        layer.strokeWeight(1)
                        layer.ellipse(0,0,6)
                        layer.rotate(this.timer.main*-6)
                        layer.line(-2.25,-2.25,-3.25,-3.25)
                        layer.line(-2.25,2.25,-3.25,3.25)
                        layer.line(2.25,-2.25,3.25,-3.25)
                        layer.line(2.25,2.25,3.25,3.25)
                        layer.rotate(this.timer.main*6)
                    break
                    case 'Fast Mixer':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(200,50,50,this.fade.main)
                        layer.ellipse(0,0,30)
                        layer.fill(100,this.fade.main)
                        layer.ellipse(0,0,24)
                        layer.fill(60,this.fade.main)
                        layer.ellipse(0,0,20)
                        layer.rotate(this.timer.main*6)
                        layer.fill(180,this.fade.main)
                        for(let a=0,la=5;a<la;a++){
                            layer.arc(-4.5,0,9,4,0,180)
                            layer.rotate(360/la)
                        }
                        layer.ellipse(0,0,2)
                    break
                    case 'Conveyor Mixer':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(200,50,50,this.fade.main)
                        layer.ellipse(0,0,30)
                        layer.fill(100,this.fade.main)
                        layer.ellipse(0,0,24)
                        layer.fill(60,this.fade.main)
                        layer.ellipse(0,0,20)
                        layer.noFill()
                        layer.stroke(225,200,50,this.fade.main)
                        layer.strokeWeight(2)
                        regTriangle(layer,0,0,5,5,0)
                        layer.noStroke()
                        layer.rotate(this.timer.main*6)
                        layer.fill(180,this.fade.main)
                        layer.arc(-4.5,0,9,4,0,180)
                        layer.arc(4.5,0,9,4,-180,0)
                        layer.ellipse(0,0,2)
                    break
                    case 'Prep Station':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(60,180,240,this.fade.main)
                        layer.rect(-10,-10,17,17,4)
                        layer.rect(-10,10,17,17,4)
                        layer.rect(10,-10,17,17,4)
                        layer.rect(10,10,17,17,4)
                        layer.fill(40,140,180,this.fade.main)
                        layer.rect(-10,-10,14,14,3)
                        layer.rect(-10,10,14,14,3)
                        layer.rect(10,-10,14,14,3)
                        layer.rect(10,10,14,14,3)
                        if(this.item!=-1){
                            layer.push()
                            layer.scale(0.5)
                            layer.translate(-20,-20)
                            this.item.display(0)
                            if(this.items>=2){
                                layer.translate(40,0)
                                this.item.display(0)
                                if(this.items>=3){
                                    layer.translate(-40,40)
                                    this.item.display(0)
                                    if(this.items>=4){
                                        layer.translate(40,0)
                                        this.item.display(0)
                                    }
                                }
                            }
                            layer.pop()
                        }
                    break
                    case 'Frozen Prep Station':
                        layer.fill(180,220,240,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height)
                        layer.fill(160,200,220,this.fade.main)
                        layer.rect(0,0,this.base.width-6,this.base.height-6)
                        layer.fill(80,200,240,this.fade.main)
                        layer.rect(-10,-10,17,17,4)
                        layer.rect(-10,10,17,17,4)
                        layer.rect(10,-10,17,17,4)
                        layer.rect(10,10,17,17,4)
                        layer.fill(60,170,220,this.fade.main)
                        layer.rect(-10,-10,14,14,3)
                        layer.rect(-10,10,14,14,3)
                        layer.rect(10,-10,14,14,3)
                        layer.rect(10,10,14,14,3)
                        if(this.item!=-1){
                            layer.push()
                            layer.scale(0.5)
                            layer.translate(-20,-20)
                            this.item.display(0)
                            if(this.items>=2){
                                layer.translate(40,0)
                                this.item.display(0)
                                if(this.items>=3){
                                    layer.translate(-40,40)
                                    this.item.display(0)
                                    if(this.items>=4){
                                        layer.translate(40,0)
                                        this.item.display(0)
                                    }
                                }
                            }
                            layer.pop()
                        }
                    break
                    case 'Stack Station':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(60,180,240,this.fade.main)
                        layer.rect(0,0,31,31,7)
                        layer.fill(40,140,180,this.fade.main)
                        layer.rect(0,0,28,28,6)
                        layer.fill(60,180,240,this.fade.main)
                        layer.rect(0,0,17,17,4)
                        layer.fill(40,140,180,this.fade.main)
                        layer.rect(0,0,14,14,3)
                        for(let a=0,la=this.items.length;a<la;a++){
                            this.items[a].display(0)
                        }
                    break
                    case 'Silo':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(120,this.fade.main)
                        layer.ellipse(0,0,36)
                        layer.fill(80,this.fade.main)
                        layer.ellipse(0,0,30)
                        layer.fill(120,this.fade.main)
                        layer.rect(0,0,30,3)
                        for(let a=0,la=8;a<la;a++){
                            layer.rotate(45)
                            layer.rect(14,0,2,3)
                        }
                    break
                    case 'Dining Table':
                        layer.fill(160,90,60,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,5)
                        layer.fill(130,70,45,this.fade.main)
                        for(let a=0,la=5;a<la;a++){
                            layer.rect(0,this.base.height*(-0.5+(a+1)/(la+1)),this.base.width,2)
                        }
                        if(this.plates.length>0){
                            this.plates[0].display(0)
                        }
                    break
                    case 'Fancy Table':
                        layer.fill(225,225,250,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,5)
                        layer.fill(135,155,200,this.fade.main)
                        layer.rect(0,0,this.base.width-4,this.base.height-4,4)
                        layer.fill(225,225,250,this.fade.main)
                        layer.rect(0,0,this.base.width-6,this.base.height-6,3)
                        if(this.plates.length>0){
                            this.plates[0].display(0)
                        }
                    break
                    case 'Small Table':
                        layer.fill(180,120,100,this.fade.main)
                        layer.ellipse(0,0,this.radius*2)
                        layer.fill(150,100,85,this.fade.main)
                        for(let a=0,la=5;a<la;a++){
                            layer.rect(0,this.radius*(-1+(a+1)/(la+1)*2),this.base.width*sqrt(1-(-1+(a+1)/(la+1)*2)**2),1)
                        }
                        if(this.plates.length>0){
                            this.plates[0].display(0)
                        }
                    break
                    case 'Metal Table':
                        layer.fill(160,180,200,this.fade.main)
                        layer.beginShape()
                        layer.vertex(-this.base.width/2,-this.base.height/2+8)
                        layer.vertex(-this.base.width/2+8,-this.base.height/2)
                        layer.vertex(this.base.width/2-8,-this.base.height/2)
                        layer.vertex(this.base.width/2,-this.base.height/2+8)
                        layer.vertex(this.base.width/2,this.base.height/2-8)
                        layer.vertex(this.base.width/2-8,this.base.height/2)
                        layer.vertex(-this.base.width/2+8,this.base.height/2)
                        layer.vertex(-this.base.width/2,this.base.height/2-8)
                        layer.endShape()
                        layer.fill(180,200,220,this.fade.main)
                        layer.beginShape()
                        layer.vertex(-this.base.width/2+5,-this.base.height/2+10)
                        layer.vertex(-this.base.width/2+10,-this.base.height/2+5)
                        layer.vertex(this.base.width/2-10,-this.base.height/2+5)
                        layer.vertex(this.base.width/2-5,-this.base.height/2+10)
                        layer.vertex(this.base.width/2-5,this.base.height/2-10)
                        layer.vertex(this.base.width/2-10,this.base.height/2-5)
                        layer.vertex(-this.base.width/2+10,this.base.height/2-5)
                        layer.vertex(-this.base.width/2+5,this.base.height/2-10)
                        layer.endShape()
                        if(this.plates.length>0){
                            this.plates[0].display(0)
                        }
                    break
                    case 'Simple Table':
                        layer.fill(160,90,60,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,5)
                        layer.fill(130,70,45,this.fade.main)
                        for(let a=0,la=5;a<la;a++){
                            layer.rect(0,this.base.height*(-0.5+(a+1)/(la+1)),this.base.width,2)
                        }
                        layer.fill(200,this.fade.main)
                        layer.rect(0,0,this.base.width-12,this.base.height+2,2)
                        if(this.plates.length>0){
                            this.plates[0].display(0)
                        }
                    break
                    case 'Starter Sink':
                        layer.fill(200,this.fade.main)
                        layer.rotate(-3)
                        layer.rect(0,0,this.base.width,this.base.height,12)
                        layer.rotate(3)
                        layer.fill(180,220,220,this.fade.main)
                        layer.rect(0,0,32,24,6)
                        layer.fill(180,200,200,this.fade.main)
                        layer.arc(0,2,12,12,-10,200)
                        layer.ellipse(0,2,9)
                    break
                    case 'Sink':
                        layer.fill(200,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,12)
                        layer.fill(180,220,220,this.fade.main)
                        layer.rect(0,0,32,24,6)
                        layer.fill(180,200,200,this.fade.main)
                        layer.ellipse(0,2,12)
                    break
                    case 'Soaking Sink':
                        layer.fill(200,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,12)
                        layer.fill(180,220,220,this.fade.main)
                        layer.rect(0,0,32,24,6)
                        layer.fill(180,200,200,this.fade.main)
                        layer.ellipse(0,2,12)
                        layer.fill(160,200,200,this.fade.main)
                        layer.rect(-15,0,2,4)
                        layer.rect(-15,-6,2,4)
                        layer.rect(-15,6,2,4)
                        layer.rect(15,0,2,4)
                        layer.rect(15,-6,2,4)
                        layer.rect(15,6,2,4)
                    break
                    case 'Wash Basin':
                        layer.fill(200,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,12)
                        layer.fill(180,220,220,this.fade.main)
                        layer.rect(0,0,40,32,8)
                        layer.fill(180,200,200,this.fade.main)
                        layer.ellipse(0,2,12)
                    break
                    case 'Power Sink':
                        layer.fill(200,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,12)
                        layer.fill(180,220,220,this.fade.main)
                        layer.rect(0,0,32,24,6)
                        layer.fill(180,200,200,this.fade.main)
                        layer.ellipse(0,3,12)
                    break
                    case 'Rinsing Sink':
                        layer.fill(200,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,12)
                        layer.fill(180,220,220,this.fade.main)
                        layer.rect(0,0,32,24,6)
                        layer.fill(180,200,200,this.fade.main)
                        layer.ellipse(0,2,12)
                        layer.fill(160,200,200,this.fade.main)
                        layer.rect(-7,-11,6,2)
                        layer.rect(7,-11,6,2)
                        layer.rect(-7,-10,3,4)
                        layer.rect(7,-10,3,4)
                    break
                    case 'Dishwasher':
                        layer.fill(200,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,8)
                        layer.stroke(180,this.fade.main)
                        layer.strokeWeight(2)
                        layer.noFill()
                        layer.rect(0,10-14*this.animSet.close,27,20,5)
                        layer.line(-13.5,11-14*this.animSet.close,13.5,11-14*this.animSet.close)
                        layer.line(-13.5,15.5-14*this.animSet.close,13.5,15.5-14*this.animSet.close)
                        layer.translate(0,6.5-14*this.animSet.close)
                    break
                    case 'Starter Plates':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.stroke(175,this.fade.main)
                        layer.strokeWeight(2)
                        layer.line(0,-16,0,-12)
                        layer.line(0,-16,-13.5,-8)
                        layer.line(-13.5,-8,-13.5,8)
                        layer.line(0,-16,13.5,-8)
                        layer.line(13.5,-8,13.5,8)
                        layer.line(-13.5,8,-10,6)
                        layer.line(13.5,8,10,6)
                    break
                    case 'Plates':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.stroke(175,this.fade.main)
                        layer.strokeWeight(2)
                        layer.line(0,-16,0,-12)
                        layer.line(0,-16,-13.5,-8)
                        layer.line(-13.5,-8,-13.5,8)
                        layer.line(0,-16,13.5,-8)
                        layer.line(13.5,-8,13.5,8)
                        layer.line(-13.5,-8,-10,-6)
                        layer.line(13.5,-8,10,-6)
                        layer.line(-13.5,8,-10,6)
                        layer.line(13.5,8,10,6)
                    break
                    case 'Large Plates':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.stroke(175,this.fade.main)
                        layer.strokeWeight(2)
                        layer.line(0,-16,0,-12)
                        layer.line(0,-16,-13.5,-8)
                        layer.line(-13.5,-8,-13.5,8)
                        layer.line(0,-16,13.5,-8)
                        layer.line(13.5,-8,13.5,8)
                        layer.line(-13.5,-8,-10,-6)
                        layer.line(13.5,-8,10,-6)
                        layer.line(-13.5,8,-10,6)
                        layer.line(13.5,8,10,6)
                        layer.line(-10,10,-13.5,8)
                        layer.line(10,10,13.5,8)
                    break
                    case 'Pots': case 'Pans': case 'Boards':
                        layer.noFill()
                        layer.stroke(190,this.fade.main)
                        layer.strokeWeight(3)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.rect(0,0,(this.base.width-3)*0.6,this.base.height-3)
                        layer.rect(0,0,(this.base.width-3)*0.2,this.base.height-3)
                    break
                    case 'Dish Rack':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.stroke(175,this.fade.main)
                        layer.strokeWeight(2)
                        layer.line(0,-8,0,8)
                        layer.line(-13.5,-8,-13.5,8)
                        layer.line(13.5,-8,13.5,8)
                        layer.line(-10,-10,-13.5,-8)
                        layer.line(10,-10,13.5,-8)
                        layer.line(-10,10,-13.5,8)
                        layer.line(10,10,13.5,8)
                        layer.line(-3.5,-10,0,-8)
                        layer.line(3.5,-10,0,-8)
                        layer.line(-3.5,10,0,8)
                        layer.line(3.5,10,0,8)
                    break
                    case 'Large Dish Rack':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.stroke(175,this.fade.main)
                        layer.strokeWeight(2)
                        layer.line(0,-8,0,8)
                        layer.line(-13.5,-8,-13.5,8)
                        layer.line(13.5,-8,13.5,8)
                        layer.line(-10,-10,-13.5,-8)
                        layer.line(10,-10,13.5,-8)
                        layer.line(-10,10,-13.5,8)
                        layer.line(10,10,13.5,8)
                        layer.line(-10,-6,-13.5,-8)
                        layer.line(10,-6,13.5,-8)
                        layer.line(-10,6,-13.5,8)
                        layer.line(10,6,13.5,8)
                        layer.line(-3.5,-10,0,-8)
                        layer.line(3.5,-10,0,-8)
                        layer.line(-3.5,10,0,8)
                        layer.line(3.5,10,0,8)
                        layer.line(-3.5,-6,0,-8)
                        layer.line(3.5,-6,0,-8)
                        layer.line(-3.5,6,0,8)
                        layer.line(3.5,6,0,8)
                    break
                    case 'Starter Trash Bin':
                        layer.fill(40,80,40,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,2)
                        if(this.trash>=this.base.trash){
                            layer.fill(80,75,70,this.fade.main)
                            layer.rect(0,0,this.base.width-5,this.base.height-5,2)
                        }else{
                            layer.fill(30,40,30,this.fade.main)
                            layer.rect(0,0,this.base.width-5,this.base.height-5,2)
                            if(this.trash>0){
                                layer.fill(80,75,70,this.fade.main)
                                layer.rect(0,0,this.base.width-12,this.base.height-12,6)
                            }
                        }
                    break
                    case 'Trash Bin':
                        layer.fill(40,80,40,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,2)
                        if(this.trash>=this.base.trash){
                            layer.fill(80,75,70,this.fade.main)
                            layer.rect(0,0,this.base.width-5,this.base.height-5,2)
                        }else{
                            layer.fill(30,40,30,this.fade.main)
                            layer.rect(0,0,this.base.width-5,this.base.height-5,2)
                            if(this.trash>0){
                                layer.fill(80,75,70,this.fade.main)
                                layer.rect(0,0,this.base.width-15,this.base.height-15,6)
                            }
                        }
                    break
                    case 'Large Trash Bin':
                        layer.fill(20,60,20,this.fade.main)
                        layer.rect(0,0,this.base.width+4,this.base.height-8,4)
                        layer.rect(0,0,this.base.width-8,this.base.height+4,4)
                        layer.fill(40,80,40,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,2)
                        if(this.trash>=this.base.trash){
                            layer.fill(80,75,70,this.fade.main)
                            layer.rect(0,0,this.base.width-5,this.base.height-5,2)
                        }else{
                            layer.fill(30,40,30,this.fade.main)
                            layer.rect(0,0,this.base.width-5,this.base.height-5,2)
                            if(this.trash>0){
                                layer.fill(80,75,70,this.fade.main)
                                layer.rect(0,0,this.base.width-15,this.base.height-15,6)
                            }
                        }
                    break
                    case 'Compost Bin':
                        layer.fill(160,100,40,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3,3)
                        layer.fill(40,80,40,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,2)
                        if(this.trash>=this.base.trash){
                            layer.fill(80,75,70,this.fade.main)
                            layer.rect(0,0,this.base.width-5,this.base.height-5,2)
                        }else{
                            layer.fill(30,40,30,this.fade.main)
                            layer.rect(0,0,this.base.width-5,this.base.height-5,2)
                            if(this.trash>0){
                                layer.fill(80,75,70,this.fade.main)
                                layer.rect(0,0,this.base.width-15,this.base.height-15,6)
                            }
                        }
                    break
                    case 'Starter Hob':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(180,this.fade.main)
                        layer.rect(0,0,32,32,10)
                        layer.noFill()
                        layer.stroke(40,this.fade.main)
                        layer.strokeWeight(2)
                        layer.ellipse(0,0,22)
                        layer.arc(0,0,12,12,-120,15)
                        layer.arc(0,0,12,12,60,195)
                        layer.line(-6,0,-11,0)
                        layer.line(0,-6,0,-11)
                        layer.line(6,0,11,0)
                        layer.line(0,6,0,11)
                        layer.line(-8,-8,-10,-10)
                        layer.line(-8,8,-10.5,10.5)
                        layer.line(8,-8,10.25,-10.25)
                        layer.line(8,8,9.5,9.5)
                    break
                    case 'Hob':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(180,this.fade.main)
                        layer.rect(0,0,32,32,10)
                        layer.noFill()
                        layer.stroke(40,this.fade.main)
                        layer.strokeWeight(2)
                        layer.ellipse(0,0,22)
                        layer.ellipse(0,0,12)
                        layer.line(-6,0,-11,0)
                        layer.line(0,-6,0,-11)
                        layer.line(6,0,11,0)
                        layer.line(0,6,0,11)
                        layer.line(-8,-8,-10.5,-10.5)
                        layer.line(-8,8,-10.5,10.5)
                        layer.line(8,-8,10.5,-10.5)
                        layer.line(8,8,10.5,10.5)
                    break
                    case 'Safe Hob':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(180,this.fade.main)
                        layer.rect(0,0,32,32,10)
                        layer.noFill()
                        layer.stroke(40,this.fade.main)
                        layer.strokeWeight(2)
                        layer.ellipse(0,0,22)
                        layer.ellipse(0,0,12)
                        layer.line(-8,-8,-10.5,-10.5)
                        layer.line(-8,8,-10.5,10.5)
                        layer.line(8,-8,10.5,-10.5)
                        layer.line(8,8,10.5,10.5)
                        layer.stroke(80,this.fade.main)
                        layer.strokeWeight(4)
                        for(let a=0,la=8;a<la;a++){
                            layer.point(8.5*lsin(a/la*360),8.5*lcos(a/la*360))
                        }
                        layer.stroke(60,240,60,this.fade.main)
                        layer.strokeWeight(2.5)
                        for(let a=0,la=8;a<la;a++){
                            layer.point(8.5*lsin(a/la*360),8.5*lcos(a/la*360))
                        }
                    break
                    case 'Fast Hob':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(180,this.fade.main)
                        layer.rect(0,0,32,32,10)
                        layer.noFill()
                        layer.strokeWeight(2)
                        layer.stroke(240,60,60,this.fade.main)
                        layer.line(-11,0,-13,0)
                        layer.line(11,0,13,0)
                        layer.line(0,-11,0,-13)
                        layer.line(0,11,0,13)
                        layer.ellipse(0,0,2)
                        layer.stroke(40,this.fade.main)
                        layer.ellipse(0,0,22)
                        layer.ellipse(0,0,12)
                        layer.line(-6,0,-11,0)
                        layer.line(0,-6,0,-11)
                        layer.line(6,0,11,0)
                        layer.line(0,6,0,11)
                        layer.line(-8,-8,-10.5,-10.5)
                        layer.line(-8,8,-10.5,10.5)
                        layer.line(8,-8,10.5,-10.5)
                        layer.line(8,8,10.5,10.5)
                    break
                    case 'Override Hob':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(180,this.fade.main)
                        layer.rect(0,0,32,32,10)
                        layer.noFill()
                        layer.stroke(40,this.fade.main)
                        layer.strokeWeight(2)
                        layer.ellipse(0,0,22)
                        layer.ellipse(0,0,12)
                        layer.line(-6,0,-11,0)
                        layer.line(0,-6,0,-11)
                        layer.line(6,0,11,0)
                        layer.line(0,6,0,11)
                        layer.line(-8,-8,-10.5,-10.5)
                        layer.line(-8,8,-10.5,10.5)
                        layer.line(8,-8,10.5,-10.5)
                        layer.line(8,8,10.5,10.5)
                        layer.stroke(240,200,40,this.fade.main)
                        layer.strokeWeight(2.5)
                        layer.line(-16,-6,-16,6)
                        layer.line(16,-6,16,6)
                        layer.line(-6,-16,6,-16)
                        layer.line(-6,16,6,16)
                        layer.stroke(240,80,40,this.fade.main)
                        layer.line(-16,-1,-16,1)
                        layer.line(16,-1,16,1)
                        layer.line(-1,-16,1,-16)
                        layer.line(-1,16,1,16)
                    break
                    case 'Oven':
                        layer.fill(200,this.fade.main)
                        layer.rect(0,24,6,5,1.5)
                        layer.rect(-9,24,6,5,1.5)
                        layer.rect(9,24,6,5,1.5)
                        layer.fill(160,60,40,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,16)
                        layer.fill(180,80,60,this.fade.main)
                        layer.rect(0,0,this.base.width-8,this.base.height-8,12)
                    break
                    case 'Fast Oven':
                        layer.fill(200,this.fade.main)
                        layer.rect(0,24,6,5,1.5)
                        layer.rect(-9,24,6,5,1.5)
                        layer.rect(9,24,6,5,1.5)
                        layer.fill(160,60,40,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,16)
                        layer.fill(180,80,60,this.fade.main)
                        layer.rect(0,0,this.base.width-8,this.base.height-8,12)
                        layer.noFill()
                        layer.strokeWeight(2)
                        layer.stroke(220,40,40,this.fade.main)
                        layer.line(-18,-4,-18,4)
                        layer.line(18,-4,18,4)
                        layer.line(-4,-18,4,-18)
                        layer.line(-4,18,4,18)
                        layer.arc(0,0,18,18,20,70)
                        layer.arc(0,0,18,18,-70,-20)
                        layer.arc(0,0,18,18,200,250)
                        layer.arc(0,0,18,18,110,160)
                    break
                    case 'Microwave':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(100,this.fade.main)
                        layer.rect(2,16,5,5,1.5)
                        layer.rect(9,16,5,5,1.5)
                        layer.fill(160,160,170,this.fade.main)
                        layer.rect(0,0,32,32,4)
                        layer.fill(130,130,140,this.fade.main)
                        layer.rect(0,0,27,27,2)
                    break
                    case 'Ordering Terminal':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(50,60,70,this.fade.main)
                        layer.rect(0,0,32,24,3)
                        layer.rect(-5,12,6,3,2)
                        layer.rect(5,12,6,3,2)
                        layer.fill(240,225,60,this.fade.main)
                        layer.rect(0,0,28,20,2)
                    break
                    case 'Display Stand':
                        layer.fill(130,85,55,this.fade.main)
                        layer.rect(0,-8,this.base.width+4,6,2)
                        layer.rect(0,8,this.base.width+4,6,2)
                        layer.fill(160,105,70,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,4)
                        layer.fill(170,120,90,this.fade.main)
                        layer.rect(0,0,this.base.width-6,this.base.height-6,2)
                    break
                    case 'Buff Floor':
                        layer.fill(200,200,225,this.fade.main*0.25)
                        layer.rect(0,0,this.base.width,this.base.height)
                        for(let a=0,la=this.flash.length;a<la;a++){
                            layer.fill(225,225,250,this.fade.main*this.flash[a].fade)
                            regStar(layer,this.flash[a].x,this.flash[a].y,4,[6*this.flash[a].size,this.flash[a].size],[6*this.flash[a].size,this.flash[a].size],this.flash[a].dir)
                        }
                    break
                    case 'Breadsticks': case 'Cutlery':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,-12,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,-12,this.base.width-3,this.base.height-3)
                        this.displayItem.fade.main=this.fade.main
                        for(let a=0,la=this.items;a<la;a++){
                            layer.push()
                            layer.translate((-16.5+a*11)*(this.direction.main>0?1:-1),-12)
                            layer.rotate(-this.direction.main)
                            this.displayItem.display(0)
                            layer.pop()
                        }
                    break
                    case 'Laborer':
                        layer.rotate(-this.direction.main)
                        layer.translate(-this.position.x,-this.position.y)
                        this.player.display(0)
                    break
                    case 'Grabber':
                        layer.fill(180,this.fade.main)
                        layer.rect(0,-this.base.height*0.2,28,8,2)
                        layer.rect(0,this.base.height*0.2,28,8,2)
                        layer.fill(75,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,4)
                        layer.fill(90,this.fade.main)
                        for(let a=0,la=6;a<la;a++){
                            layer.rect(0,-24+(this.anim+4)%8+a*8,a==0?min(24,16+((this.anim+4)%8)*2):a==la-1?min(24,32-((this.anim+4)%8)*2):24,2)
                        }
                        layer.noFill()
                        layer.stroke(225,200,50,this.fade.main)
                        layer.strokeWeight(2)
                        regTriangle(layer,0,-12,5,5,0)
                        regTriangle(layer,0,0,5,5,0)
                        regTriangle(layer,0,12,5,5,0)
                    break
                    case 'Levitating Grabber':
                        layer.fill(140,95,80,this.fade.main*0.5)
                        layer.rect(-this.base.width*0.5+1,0,2,this.base.height)
                        layer.rect(this.base.width*0.5-1,0,2,this.base.height)
                        layer.fill(180,125,100,this.fade.main*0.5)
                        layer.rect(-this.base.width*0.5+4,0,2,this.base.height)
                        layer.rect(this.base.width*0.5-4,0,2,this.base.height)
                        layer.fill(90,this.fade.main*0.5)
                        for(let a=0,la=6;a<la;a++){
                            layer.rect(0,-24+(this.anim+4)%8+a*8,a==0?min(24,16+((this.anim+4)%8)*2):a==la-1?min(24,32-((this.anim+4)%8)*2):24,2)
                        }
                        layer.noFill()
                        layer.stroke(225,200,50,this.fade.main)
                        layer.strokeWeight(2)
                        regTriangle(layer,0,-12,5,5,0)
                        regTriangle(layer,0,0,5,5,0)
                        regTriangle(layer,0,12,5,5,0)
                    break
                    case 'Combiner':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(160,this.fade.main)
                        regPoly(layer,0,0,8,20,20,22.5)
                        layer.fill(120,this.fade.main)
                        regPoly(layer,0,0,8,16,16,22.5)
                        layer.noFill()
                        layer.stroke(225,200,50,this.fade.main)
                        layer.strokeWeight(2)
                        regTriangle(layer,0,0,5,5,0)
                        regPolyOpen(layer,0,0,8,11,11,22.5)
                    break
                    case 'Portioner':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(160,this.fade.main)
                        regPoly(layer,0,0,8,20,20,22.5)
                        layer.fill(120,this.fade.main)
                        regPoly(layer,0,0,8,16,16,22.5)
                        layer.noFill()
                        layer.stroke(225,200,50,this.fade.main)
                        layer.strokeWeight(2)
                        regTriangle(layer,0,0,5,5,60)
                        regPolyOpen(layer,0,0,8,11,11,22.5)
                    break
                    case 'Gasser':
                        layer.fill(255,165,15,this.fade.main)
                        layer.rect(0,-this.base.width*0.25,this.base.width,this.base.height-this.base.width*0.5)
                        layer.ellipse(0,this.base.height*0.5-this.base.width*0.5,this.base.width)
                        layer.fill(255,75,35,this.fade.main)
                        layer.rect(0,-this.base.height*0.5+11.25,this.base.width+2,2.5,1)
                        layer.rect(0,-this.base.height*0.5+16.25,this.base.width+2,2.5,1)
                        layer.fill(160,90,60,this.fade.main)
                        layer.rect(0,-this.base.height*0.5+2.5,this.base.width+4,5,2)
                    break
                    case 'Teleporter':
                        layer.fill(80,this.fade.main)
                        regPoly(layer,0,0,8,16.5,16.5,22.5)
                        layer.fill(175,210,230,this.fade.main)
                        regPoly(layer,0,0,8,13.5,13.5,22.5)
                        layer.fill(240,this.fade.main)
                        for(let a=0,la=8;a<la;a++){
                            layer.rect(10,0,2,5,1)
                            layer.rect(7,0,2,3,1)
                            layer.rotate(360/la)
                        }
                    break
                    case 'Fish': case 'Fish Fillet': case 'Spiny Fish': case 'Crabs': case 'Lobster':
                        layer.fill(50,150,200,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height)
                        layer.fill(25,75,100,this.fade.main)
                        layer.rect(0,0,this.base.width-6,this.base.height-6)
                        layer.fill(125,225,250,this.fade.main)
                        layer.ellipse(0,0,this.base.width-15,this.base.height-15)
                        this.displayItem.fade.main=this.fade.main
                        this.displayItem.display(0)
                    break
                    case 'Meat': case 'Hot Dogs': case 'Milk': case 'Bone Meat': case 'Thick Meat': case 'Chicken': case 'Patties': case 'Bacon':
                        layer.fill(220,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height)
                        layer.fill(180,180,200,this.fade.main)
                        layer.rect(0,0,this.base.width-8,this.base.height-8)
                        this.displayItem.fade.main=this.fade.main
                        this.displayItem.display(0)
                        layer.fill(220,this.fade.main)
                        layer.rect(0,-10/3,this.base.width,2)
                        layer.rect(0,10/3,this.base.width,2)
                        layer.rect(0,-10,this.base.width,2)
                        layer.rect(0,10,this.base.width,2)
                    break
                    case 'Lettuce': case 'Tomatoes': case 'Onions': case 'Apples': case 'Garlic': case 'Broccoli': case 'Cherries': case 'Lemons': case 'Soybeans': case 'Peppers':
                    case 'Basil': case 'Pumpkins':
                        layer.fill(160,100,40,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height)
                        layer.fill(130,85,40,this.fade.main)
                        layer.rect(0,0,this.base.width-6,this.base.height-6)
                        layer.push()
                        layer.translate(-9,3)
                        this.displayItem.fade.main=this.fade.main
                        this.displayItem.display(0)
                        layer.translate(18,-6)
                        layer.rotate(15)
                        this.displayItem.display(0)
                        layer.pop()
                    break
                    case 'Flour':
                        layer.fill(180,140,80,this.fade.main)
                        layer.ellipse(0,0,this.radius*2)
                        layer.fill(200,180,160,this.fade.main)
                        layer.ellipse(0,0,this.radius*2-12)
                    break
                    case 'Oil':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(100,120,40,this.fade.main)
                        layer.rect(0,0,13,13,3)
                        layer.fill(140,160,40,this.fade.main)
                        layer.rect(0,0,11,11,2)
                        layer.fill(220,120,60,this.fade.main)
                        layer.rect(0,0,4,4,1.5)
                    break
                    case 'Cheese': case 'Chocolate': case 'Butter': case 'Pickles': case 'Sprinkles':
                        layer.fill(220,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,4)
                        layer.fill(180,this.fade.main)
                        for(let a=0,la=4;a<la;a++){
                            layer.rect(0,this.height*(-0.5+(a+1)/(la+1)),this.base.width,1)
                            layer.rect(this.width*(-0.5+(a+1)/(la+1)),0,1,this.base.height)
                        }
                        this.displayItem.fade.main=this.fade.main
                        this.displayItem.display(0)
                    break
                    case 'Coffee Machine':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(220,this.fade.main)
                        layer.rect(0,0,24,24,6)
                        layer.fill(70,80,90,this.fade.main)
                        layer.rect(0,0,20,20,4)
                        if(this.cycle>0){
                            layer.fill(250,this.fade.main*this.animSet.cycle)
                            layer.ellipse(0,0,10.5)
                            layer.ellipse(5,0,4)
                            layer.fill(80+150*this.cycle/180,45+185*this.cycle/180,10+220*this.cycle/180,this.fade.main*this.animSet.cycle)
                            layer.ellipse(0,0,7.5)
                        }
                    break
                    case 'Nuts':
                        layer.fill(180,140,80,this.fade.main)
                        layer.ellipse(0,0,this.radius*2)
                        layer.fill(160,120,60,this.fade.main)
                        layer.ellipse(0,0,this.radius*2-12)
                        layer.noFill()
                        layer.stroke(250,250,220,this.fade.main)
                        layer.strokeWeight(3)
                        layer.arc(2,2,5,5,-110,10)
                        layer.arc(-1,0,5,5,150,270)
                        layer.arc(3,5,5,5,50,170)
                        layer.arc(4,-2,5,5,-50,70)
                        layer.arc(-3,-6,5,5,-150,-30)
                        layer.arc(-5,4,5,5,110,230)
                        layer.arc(-10,-1,5,5,10,130)
                        layer.arc(1,-9,5,5,-90,30)
                        layer.arc(11,3,5,5,-190,-70)
                        layer.arc(-6,-10,5,5,70,190)
                        layer.arc(11,4,5,5,-30,90)
                        layer.arc(12,-4,5,5,-130,-10)
                        layer.arc(-11,-5,5,5,-230,-10)
                        layer.arc(-12,5,5,5,30,150)
                        layer.arc(4,11,5,5,-70,50)
                        layer.arc(6,-11,5,5,-170,-50)
                        layer.arc(-2,-12,5,5,90,210)
                        layer.arc(-6,9,5,5,-10,110)
                        layer.arc(-1,14,5,5,-110,10)
                    break
                    case 'Hot Dog Buns': case 'Burger Buns':
                        layer.noFill()
                        layer.stroke(190,this.fade.main)
                        layer.strokeWeight(3)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.rect(0,0,(this.base.width-3)*0.6,this.base.height-3)
                        layer.rect(0,0,(this.base.width-3)*0.2,this.base.height-3)
                        layer.push()
                        layer.translate(-9,3)
                        this.displayItem.fade.main=this.fade.main
                        this.displayItem.display(0)
                        layer.translate(18,-6)
                        layer.rotate(15)
                        this.displayItem.display(0)
                        layer.pop()
                    break
                    case 'Ketchup': case 'Mustard':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,-12,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,-12,this.base.width-3,this.base.height-3)
                        this.displayItem.fade.main=this.fade.main
                        for(let a=0,la=this.items;a<la;a++){
                            layer.push()
                            layer.translate((-12+a*12)*(this.direction.main>0?1:-1),-12)
                            layer.rotate(-this.direction.main)
                            this.displayItem.display(0)
                            layer.pop()
                        }
                    break
                    case 'Noodles': case 'Pasta Sheet': case 'Macaroni':
                        layer.fill(220,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,4)
                        layer.fill(180,this.fade.main)
                        for(let a=0,la=4;a<la;a++){
                            layer.rect(0,this.height*(-0.5+(a+1)/(la+1)),this.base.width,1)
                            layer.rect(this.width*(-0.5+(a+1)/(la+1)),0,1,this.base.height)
                        }
                        layer.fill(160,100,40,this.fade.main)
                        layer.rect(0,0,this.base.width-4,this.base.height-10)
                        layer.fill(130,85,40,this.fade.main)
                        layer.rect(0,0,this.base.width-10,this.base.height-16)
                        this.displayItem.fade.main=this.fade.main
                        this.displayItem.display(0)
                    break
                    case 'Sugar':
                        layer.fill(140,180,200,this.fade.main)
                        layer.ellipse(0,0,this.radius*2)
                        layer.fill(210,this.fade.main)
                        layer.ellipse(0,0,this.radius*2-12)
                    break
                    case 'Eggs':
                        layer.noFill()
                        layer.stroke(190,this.fade.main)
                        layer.strokeWeight(3)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.rect(0,0,(this.base.width-3)*0.6,this.base.height-3)
                        layer.rect(0,0,(this.base.width-3)*0.2,this.base.height-3)
                        layer.noStroke()
                        layer.fill(235,170,85,this.fade.main)
                        layer.rect(0,0,27,15,3)
                        layer.fill(245,this.fade.main)
                        layer.arc(-8,1,6,6,0,180)
                        layer.arc(-8,1,6,10,-180,0)
                        layer.arc(0,1,6,6,0,180)
                        layer.arc(0,1,6,10,-180,0)
                        layer.arc(8,1,6,6,0,180)
                        layer.arc(8,1,6,10,-180,0)
                    break
                    case 'Waffle Iron':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,0,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,0,this.base.width-3,this.base.height-3)
                        layer.fill(80,this.fade.main)
                        layer.rect(0,0,24,24,3)
                        layer.fill(60,this.fade.main)
                        layer.rect(0,0,20,20,2)
                        layer.stroke(100,this.fade.main)
                        layer.strokeWeight(1.28)
                        layer.line(0,-6.4,0,6.4)
                        layer.line(-3.2,-6.4,-3.2,6.4)
                        layer.line(-6.4,-6.4,-6.4,6.4)
                        layer.line(3.2,-6.4,3.2,6.4)
                        layer.line(6.4,-6.4,6.4,6.4)
                        layer.line(-6.4,0,6.4,0)
                        layer.line(-6.4,-3.2,6.4,-3.2)
                        layer.line(-6.4,-6.4,6.4,-6.4)
                        layer.line(-6.4,3.2,6.4,3.2)
                        layer.line(-6.4,6.4,6.4,6.4)
                    break
                    case 'Potatoes':
                        layer.fill(180,140,80,this.fade.main)
                        layer.ellipse(0,0,this.radius*2)
                        layer.fill(160,120,60,this.fade.main)
                        layer.ellipse(0,0,this.radius*2-12)
                        layer.fill(190,155,100,this.fade.main)
                        layer.ellipse(-7,-6,16,14)
                        layer.ellipse(-3,8,14,16)
                        layer.rotate(-30)
                        layer.ellipse(9,1,16,14)
                    break
                    case 'Ice Cream':
                        layer.fill(220,240,240,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,10)
                        layer.fill(200,220,220,this.fade.main)
                        layer.rect(-this.base.width/4+0.75,0,this.base.width/2-4.5,this.base.height-6,8)
                        layer.rect(this.base.width/4-0.75,0,this.base.width/2-4.5,this.base.height-6,8)
                        layer.fill(195,125,55,this.fade.main)
                        layer.rect(-this.base.width/4+0.75,0,this.base.width/2-10.5,this.base.height-12,6)
                        layer.fill(255,255,180,this.fade.main)
                        layer.rect(this.base.width/4-0.75,0,this.base.width/2-10.5,this.base.height-12,6)
                    break
                    case 'Bonito':
                        layer.fill(180,140,80,this.fade.main)
                        layer.ellipse(0,0,this.radius*2)
                        layer.fill(250,175,155,this.fade.main)
                        layer.ellipse(0,0,this.radius*2-12)
                    break
                    case 'Cocoa Powder':
                        layer.fill(180,140,80,this.fade.main)
                        layer.ellipse(0,0,this.radius*2)
                        layer.fill(140,80,40,this.fade.main)
                        layer.ellipse(0,0,this.radius*2-12)
                    break
                    case 'Miso':
                        layer.fill(140,180,200,this.fade.main)
                        layer.ellipse(0,0,this.radius*2)
                        layer.fill(210,165,80,this.fade.main)
                        layer.ellipse(0,0,this.radius*2-12)
                    break
                    case 'Rice':
                        layer.fill(180,140,80,this.fade.main)
                        layer.ellipse(0,0,this.radius*2)
                        layer.fill(240,this.fade.main)
                        layer.ellipse(0,0,this.radius*2-12)
                        layer.rotate(25)
                        layer.fill(200,this.fade.main)
                        for(let a=0,la=11;a<la;a++){
                            for(let b=0,lb=11;b<lb;b++){
                                if(even(a,la)**2+even(b,lb)**2<34){
                                    layer.ellipse(3*even(a,la),3*even(b,lb),1.5+(a+b)%2*1.5,3-(a+b)%2*1.5)
                                }
                            }
                        }
                    break
                    case 'Cinnamon':
                        layer.fill(220,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,4)
                        layer.fill(180,this.fade.main)
                        for(let a=0,la=4;a<la;a++){
                            layer.rect(0,this.height*(-0.5+(a+1)/(la+1)),this.base.width,1)
                            layer.rect(this.width*(-0.5+(a+1)/(la+1)),0,1,this.base.height)
                        }
                        layer.rotate(10)
                        this.displayItem.fade.main=this.fade.main
                        this.displayItem.display(0)
                    break
                    case 'Wine':
                        layer.fill(220,this.fade.main)
                        layer.rect(-this.base.width*0.5,4,4,6,2)
                        layer.fill(220,160,100,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,4)
                        layer.fill(220,this.fade.main)
                        layer.rect(-10,0,4,this.base.height+2,2)
                        layer.rect(10,0,4,this.base.height+2,2)
                    break
                    case 'Booking Desk':
                        layer.fill(140,95,80,this.fade.main)
                        layer.rect(0,-12,this.base.width+3,this.base.height+3)
                        layer.fill(180,125,100,this.fade.main)
                        layer.rect(0,-12,this.base.width-3,this.base.height-3)
                        layer.fill(40,120,40,this.fade.main)
                        layer.rect(0,-12,14,12,2)
                        layer.fill(240,this.fade.main)
                        layer.ellipse(0,-12,10)
                        layer.fill(60,120,60,this.fade.main)
                        layer.ellipse(0,-12,8)
                        layer.fill(40,80,40,this.fade.main)
                        layer.rect(0,-12,16,4,2)
                        layer.rect(-9,-12,6,5,2)
                        layer.rect(9,-12,6,5,2)
                    break
                    case 'Mozzarella':
                        layer.fill(200,this.fade.main)
                        layer.rect(0,0,this.base.width,this.base.height,4)
                        layer.fill(160,this.fade.main)
                        for(let a=0,la=4;a<la;a++){
                            layer.rect(0,this.height*(-0.5+(a+1)/(la+1)),this.base.width,1)
                            layer.rect(this.width*(-0.5+(a+1)/(la+1)),0,1,this.base.height)
                        }
                        this.displayItem.fade.main=this.fade.main
                        this.displayItem.display(0)
                    break
                    //mark
                }
                if(this.name!='Prep Station'&&this.name!='Frozen Prep Station'&&this.name!='Grabber'&&this.name!='Levitating Grabber'&&this.name!='Combiner'&&this.name!='Portioner'&&this.name!='Conveyor Mixer'&&this.item!=-1){
                    this.item.display(0)
                }
                switch(this.name){
                    case 'Oven':
                        layer.push()
                        layer.translate(0,-20)
                        layer.scale(1,this.animSet.close)
                        layer.fill(240,this.fade.main*0.5)
                        layer.stroke(160,60,40,this.fade.main)
                        layer.strokeWeight(8)
                        layer.rect(0,20,32,32,8)
                        layer.pop()
                    break
                    case 'Fast Oven':
                        layer.push()
                        layer.translate(0,-20)
                        layer.scale(1,this.animSet.close)
                        layer.fill(240,this.fade.main*0.5)
                        layer.stroke(160,60,40,this.fade.main)
                        layer.strokeWeight(8)
                        layer.rect(0,20,32,32,8)
                        layer.stroke(220,40,40,this.fade.main)
                        layer.strokeWeight(2)
                        layer.line(-18,14,-18,26)
                        layer.line(18,14,18,26)
                        layer.line(-6,2,6,2)
                        layer.line(-6,38,6,38)
                        layer.pop()
                    break
                    case 'Microwave':
                        layer.push()
                        layer.translate(0,-15)
                        layer.scale(1,this.animSet.close)
                        layer.fill(240,this.fade.main*0.5)
                        layer.stroke(160,160,170,this.fade.main)
                        layer.strokeWeight(3)
                        layer.rect(0,15,29.5,29.5,3.5)
                        layer.pop()
                    break
                    case 'Starter Sink':
                        layer.fill(220,this.fade.main)
                        layer.rect(0,-12,4,9,3)
                    break
                    case 'Sink': case 'Soaking Sink': case 'Rinsing Sink':
                        layer.fill(220,this.fade.main)
                        layer.rect(0,-12,5,10,3)
                    break
                    case 'Wash Basin':
                        layer.fill(220,this.fade.main)
                        layer.rect(0,-15,5,10,3)
                    break
                    case 'Power Sink':
                        layer.fill(220,this.fade.main)
                        layer.rect(0,-11,9,12,3)
                    break
                    case 'Dishwasher':
                        layer.translate(0,-6.5+14*this.animSet.close)
                        layer.noStroke()
                        layer.fill(220,this.fade.main)
                        layer.rect(0,-6,this.base.width+4,this.base.height-8,8)
                        layer.fill(240,240,40,this.fade.main)
                        layer.ellipse(-8,2,4)
                        layer.ellipse(0,2,4)
                        layer.ellipse(8,2,4)
                    break
                    case 'Coffee Machine':
                        layer.fill(160,this.fade.main)
                        layer.rect(-5,0,6,4,2)
                        layer.fill(240,80,80,this.fade.main)
                        layer.rect(0,-7,28,14,6,6,3,3)
                    break
                    case 'Waffle Iron':
                        layer.push()
                        layer.translate(0,-12)
                        layer.scale(1,this.animSet.close)
                        layer.noStroke()
                        layer.fill(80,this.fade.main)
                        layer.rect(0,12,24,24,3)
                        layer.fill(60,this.fade.main)
                        layer.rect(0,12,20,20,2)
                        layer.pop()
                    break
                    case 'Ice Cream':
                        layer.stroke(180,200,200,this.fade.main)
                        layer.strokeWeight(4)
                        layer.fill(200,this.fade.main*0.5)
                        layer.rect((this.base.width-3)*(0.25-this.animSet.close*0.5),0,this.base.width*0.5-2.5,this.base.height-4,6)
                    break
                }
                layer.pop()
            break
            case 1:
                layer.push()
                layer.translate(this.position.x+this.offset.position.x,this.position.y+this.offset.position.y)
                layer.noStroke()
                switch(this.name){
                    case 'Crate':
                        if(this.animSet.contain>0){
                            layer.fill(225,this.fade.main*this.animSet.contain)
                            layer.rect(0,-24,4*types.wall[this.contain].name.length+18,12,4)
                            layer.fill(0,this.fade.main*this.animSet.contain)
                            layer.textSize(10)
                            layer.text(types.wall[this.contain].name,0,-24)
                        }
                    break
                    case 'Blueprint':
                        if(this.animSet.contain>0){
                            let len=numLength(this.cost)
                            layer.fill(225,this.fade.main*this.animSet.contain)
                            layer.rect(0,-27,4*len+24,12,4)
                            layer.fill(0,this.fade.main*this.animSet.contain)
                            layer.textSize(10)
                            layer.text(this.cost,-4,-27)
                            layer.stroke(0,this.fade.main*this.animSet.contain)
                            layer.strokeWeight(1)
                            layer.noFill()
                            layer.ellipse(2*len+6,-27,9)
                            layer.ellipse(2*len+6,-27,6)
                        }
                        if(this.animSet.desc>0){
                            layer.noStroke()
                            layer.fill(225,this.fade.main*this.animSet.desc)
                            layer.rect(0,0,100,30,4)
                            layer.fill(0,this.fade.main*this.animSet.desc)
                            layer.textSize(8)
                            layer.text(types.wall[this.contain].desc,0,0,94)
                        }
                    break
                    case 'Option':
                        if(this.animSet.contain>0){
                            switch(this.contain){
                                case 2:
                                    let len=numLength(this.parent.reroll.cost*(this.parent.operation.cardManager.hasCard('Gambler')?0.6:1))
                                    layer.fill(225,this.fade.main*this.animSet.contain)
                                    layer.rect(0,-27,4*len+24,12,4)
                                    layer.fill(0,this.fade.main*this.animSet.contain)
                                    layer.textSize(10)
                                    layer.text(this.parent.reroll.cost*(this.parent.operation.cardManager.hasCard('Gambler')?0.6:1),-4,-27)
                                    layer.stroke(0,this.fade.main*this.animSet.contain)
                                    layer.strokeWeight(1)   
                                    layer.noFill()
                                    layer.ellipse(2*len+6,-27,9)
                                    layer.ellipse(2*len+6,-27,6)
                                break
                            }
                        }
                    break
                    case 'Stack Station':
                        layer.fill(225,this.fade.main*this.animSet.num)
                        layer.rect(-16,-16,12,12,4)
                        layer.fill(0,this.fade.main*this.animSet.num)
                        layer.textSize(10)
                        layer.text(this.items.length+1,-16,-16)
                    break
                    case 'Silo':
                        layer.fill(225,this.fade.main*this.animSet.num)
                        layer.rect(-16,-16,12,12,4)
                        layer.fill(0,this.fade.main*this.animSet.num)
                        layer.textSize(10)
                        layer.text(this.items,-16,-16)
                    break
                    case 'Starter Plates': case 'Plates': case 'Large Plates':
                    case 'Dish Rack': case 'Large Dish Rack':
                    case 'Wash Basin': case 'Dishwasher':
                        layer.fill(225,this.fade.main*this.animSet.num)
                        layer.rect(-16,-16,12,12,4)
                        layer.fill(0,this.fade.main*this.animSet.num)
                        layer.textSize(10)
                        layer.text(this.plates,-16,-16)
                    break
                    case 'Pots':
                        layer.fill(225,this.fade.main*this.animSet.num)
                        layer.rect(-16,-16,12,12,4)
                        layer.fill(0,this.fade.main*this.animSet.num)
                        layer.textSize(10)
                        layer.text(this.pots,-16,-16)
                    break
                    case 'Pans':
                        layer.fill(225,this.fade.main*this.animSet.num)
                        layer.rect(-16,-16,12,12,4)
                        layer.fill(0,this.fade.main*this.animSet.num)
                        layer.textSize(10)
                        layer.text(this.pans,-16,-16)
                    break
                    case 'Boards':
                        layer.fill(225,this.fade.main*this.animSet.num)
                        layer.rect(-16,-16,12,12,4)
                        layer.fill(0,this.fade.main*this.animSet.num)
                        layer.textSize(10)
                        layer.text(this.boards,-16,-16)
                    break
                    case 'Starter Trash Bin': case 'Trash Bin': case 'Large Trash Bin': case 'Compost Bin':
                        layer.fill(225,this.fade.main*this.animSet.num)
                        layer.rect(-16,-16,12,12,4)
                        layer.fill(0,this.fade.main*this.animSet.num)
                        layer.textSize(10)
                        layer.text(this.trash,-16,-16)
                    break
                    case 'Dining Table': case 'Fancy Table': case 'Small Table': case 'Metal Table': case 'Simple Table':
                        layer.fill(225,this.fade.main*this.animSet.num)
                        layer.rect(-16,-16,12,12,4)
                        layer.fill(0,this.fade.main*this.animSet.num)
                        layer.textSize(10)
                        layer.text(this.plates.length,-16,-16)
                        if(this.animSet.phase[2]>0||this.animSet.phase[3]>0||this.animSet.phase[4]>0){
                            layer.fill(40,this.fade.main*max(max(this.animSet.phase[2],this.animSet.phase[3]),this.animSet.phase[4]))
                            layer.rect(0,-8,36,8,3)
                            let part=this.patience.main/this.patience.base
                            layer.fill(constrain(460-part*440,20,240),constrain(20+part*440,20,240),20,this.fade.main*max(max(this.animSet.phase[2],this.animSet.phase[3]),this.animSet.phase[4]))
                            layer.rect(-16.5*(1-part),-8,33*part,5,2)
                        }
                    break
                    case 'Grabber': case 'Levitating Grabber':
                        layer.rotate(this.direction.main)
                        layer.translate(0,-48+this.anim)
                        if(this.item!=-1){
                            this.item.display(0)
                        }
                        layer.rotate(-this.direction.main)
                    break
                    case 'Combiner': case 'Portioner': case 'Conveyor Mixer':
                        layer.rotate(this.direction.main)
                        layer.translate(0,this.anim)
                        if(this.item!=-1){
                            this.item.display(0)
                        }
                        layer.rotate(-this.direction.main)
                    break
                    case 'Coffee Machine':
                        if(this.animSet.cycle>0){
                            layer.fill(40,this.fade.main*this.animSet.cycle)
                            layer.rect(0,-8,36,8,3)
                            let part=1-this.cycle/180
                            layer.fill(20,240,20,this.fade.main*this.animSet.cycle)
                            if(this.parent.operation.cardManager.hasCard('Blurry Sight')){
                                layer.rect(0,-9.7,33,2,1.6)
                                layer.rect(0,-6.3,33,2,1.6)
                            }else{
                                layer.rect(-16.5*(1-part),-8,33*part,5,2)
                            }
                        }
                    break
                }
                if(this.item!=-1){
                    switch(this.name){
                        case 'Blueprint': case 'Option':
                            this.item.display(1)
                            this.item.displayProcess([8])
                        break
                        case 'Oven': case 'Fast Oven':
                            if(this.close){
                                this.item.display(2)
                            }else{
                                this.item.display(1)
                                this.item.displayProcess([1,9])
                            }
                        break
                        default:
                            this.item.display(1)
                        break
                    }
                }
                layer.pop()
            break
        }
    }
    update(){
        super.update()
        this.velocity.x=0
        this.velocity.y=0
        let visible
        switch(this.name){
            case 'Crate':
                visible=false
                for(let a=0,la=this.parent.entities.players.length;a<la;a++){
                    if(dist(this.position.x,this.position.y,this.parent.entities.players[a].position.x,this.parent.entities.players[a].position.y)<80){
                        visible=true
                    }
                }
                this.animSet.contain=smoothAnim(this.animSet.contain,visible,0,1,5)
            break
            case 'Blueprint':
                visible=false
                for(let a=0,la=this.parent.entities.players.length;a<la;a++){
                    if(dist(this.position.x,this.position.y,this.parent.entities.players[a].position.x,this.parent.entities.players[a].position.y)<50){
                        visible=true
                    }
                }
                this.animSet.desc=smoothAnim(this.animSet.desc,visible&&!this.getItemProcessVisible(),0,1,5)
                if(!visible){
                    for(let a=0,la=this.parent.entities.players.length;a<la;a++){
                        if(dist(this.position.x,this.position.y,this.parent.entities.players[a].position.x,this.parent.entities.players[a].position.y)<80){
                            visible=true
                        }
                    }
                }
                this.animSet.contain=smoothAnim(this.animSet.contain,visible&&!this.getItemProcessVisible(),0,1,5)
            break
            case 'Option':
                visible=false
                for(let a=0,la=this.parent.entities.players.length;a<la;a++){
                    if(dist(this.position.x,this.position.y,this.parent.entities.players[a].position.x,this.parent.entities.players[a].position.y)<80){
                        visible=true
                    }
                }
                this.animSet.contain=smoothAnim(this.animSet.contain,visible&&!this.getItemProcessVisible(),0,1,5)
            break
            case 'Stack Station':
                for(let a=0,la=this.items.length;a<la;a++){
                    this.items[a].parent=this
                    this.items[a].parentClass=1
                    this.items[a].update()
                }
                this.animSet.num=smoothAnim(this.animSet.num,this.item!=-1,0,1,5)
            break
            case 'Silo':
                this.animSet.num=smoothAnim(this.animSet.num,this.items>0,0,1,5)
            break
            case 'Starter Plates': case 'Plates': case 'Large Plates':
            case 'Dish Rack': case 'Large Dish Rack':
            case 'Wash Basin':
                this.animSet.num=smoothAnim(this.animSet.num,this.plates>0,0,1,5)
            break
            case 'Dishwasher':
                this.animSet.num=smoothAnim(this.animSet.num,this.plates>0,0,1,5)
                this.animSet.close=smoothAnim(this.animSet.close,this.cycle>0,0,1,5)
                if(this.cycle>0){
                    this.cycle-=this.buff[0]
                    if(this.item!=-1){
                        let result=this.item.generalProcess([4],this.speed*this.buff[0])
                        for(let a=0,la=result.length;a<la;a++){
                            switch(result[a].type){
                                case 4:
                                    this.item=this.generateItem(result[a].result)
                                break
                            }
                        }
                    }
                }
            break
            case 'Pots':
                this.animSet.num=smoothAnim(this.animSet.num,this.pots>0,0,1,5)
            break
            case 'Pans':
                this.animSet.num=smoothAnim(this.animSet.num,this.pans>0,0,1,5)
            break
            case 'Boards':
                this.animSet.num=smoothAnim(this.animSet.num,this.boards>0,0,1,5)
            break
            case 'Starter Trash Bin': case 'Trash Bin': case 'Large Trash Bin': case 'Compost Bin':
                this.animSet.num=smoothAnim(this.animSet.num,this.trash>0,0,1,5)
            break
            case 'Mixer': case 'Fast Mixer':
                if(this.item!=-1){
                    let result=this.item.generalProcess([2,3],this.speed[2]*this.buff[0])
                    for(let a=0,la=result.length;a<la;a++){
                        switch(result[a].type){
                            case 2: case 3:
                                this.item=this.generateItem(result[a].result)
                            break
                        }
                    }
                }
            break
            case 'Heated Mixer':
                if(this.item!=-1){
                    this.item.moved=false
                    let result=this.item.generalProcess([2,3],this.speed[2]*this.buff[0])
                    for(let a=0,la=result.length;a<la;a++){
                        switch(result[a].type){
                            case 2: case 3:
                                this.item=this.generateItem(result[a].result)
                            break
                        }
                    }
                    if(!this.item.moved){
                        result=this.item.generalProcess([1,9],this.speed[3]*this.buff[0])
                        for(let a=0,la=result.length;a<la;a++){
                            switch(result[a].type){
                                case 1: case 9:
                                    this.item=this.generateItem(result[a].result)
                                break
                            }
                        }
                    }
                }
            break
            case 'Conveyor Mixer':
                if(this.item!=-1){
                    this.item.moved=false
                    let result=this.item.generalProcess([2,3],this.speed[2]*this.buff[0])
                    for(let a=0,la=result.length;a<la;a++){
                        switch(result[a].type){
                            case 2: case 3:
                                this.item=this.generateItem(result[a].result)
                            break
                        }
                    }
                    if(!this.item.moved){
                        if(this.parent.operation.dayManager.phase==1||this.parent.operation.dayManager.phase==2){
                            let hand
                            hand={position:{x:this.position.x-lsin(this.direction.main)*this.handLen,y:this.position.y+lcos(this.direction.main)*this.handLen}}
                            for(let a=0,la=this.parent.entities.walls.length;a<la;a++){
                                for(let b=0,lb=this.parent.entities.walls[a].length;b<lb;b++){
                                    let obj=this.parent.entities.walls[a][b]
                                    if(obj!=this&&obj.checkIn(0,hand)){
                                        switch(obj.name){
                                            case 'Starter Plates': case 'Plates': case 'Large Plates':
                                                if(xthis.item.name=='Plate'&&obj.plates<obj.base.plates){
                                                    this.anim++
                                                    if(this.anim>=48){
                                                        this.anim=0
                                                        obj.grabEffect(this)
                                                    }
                                                }
                                            break
                                            case 'Pots':
                                                if(this.item.name=='Pot'&&obj.pots<obj.base.pots){
                                                    this.anim++
                                                    if(this.anim>=48){
                                                        this.anim=0
                                                        obj.grabEffect(this)
                                                    }
                                                }
                                            break
                                            case 'Pans':
                                                if(this.item.name=='Pan'&&obj.pans<obj.base.pans){
                                                    this.anim++
                                                    if(this.anim>=48){
                                                        this.anim=0
                                                        obj.grabEffect(this)
                                                    }
                                                }
                                            break
                                            case 'Boards':
                                                if(this.item.name=='board'&&obj.boards<obj.base.boards){
                                                    this.anim++
                                                    if(this.anim>=48){
                                                        this.anim=0
                                                        obj.grabEffect(this)
                                                    }
                                                }
                                            break
                                            case 'Dish Rack': case 'Large Dish Rack':
                                                if(this.item.name=='Dirty Plate'&&obj.plates<obj.base.plates){
                                                    this.anim++
                                                    if(this.anim>=48){
                                                        this.anim=0
                                                        obj.grabEffect(this)
                                                    }
                                                }
                                            break
                                            case 'Counter': case 'Freezer': case 'Cutting Board': case 'Rolling Board': case 'Portioning Board': case 'Swiss Army Board': case 'Levitating Counter':
                                            case 'Tin': case 'Tray': case 'Donut Tray': case 'Cupcake Stand':
                                            case 'Dining Table': case 'Fancy Table': case 'Small Table': case 'Metal Table': case 'Simple Table':
                                            case 'Combiner': case 'Portioner': case 'Teleporter':
                                            case 'Display Stand':
                                                if(obj.item==-1&&this.item.fade.trigger){
                                                    this.anim++
                                                    if(this.anim>=48){
                                                        this.anim=0
                                                        obj.grabEffect(this)
                                                    }
                                                }
                                            break
                                            case 'Grabber': case 'Levitating Grabber':
                                                if(obj.item==-1){
                                                    this.anim++
                                                    if(this.anim>=48){
                                                        this.anim=0
                                                        obj.grabEffect(this)
                                                    }
                                                }
                                            break
                                            case 'Mixer': case 'Heated Mixer': case 'Fast Mixer': case 'Conveyor Mixer':
                                            case 'Starter Hob': case 'Hob': case 'Safe Hob': case 'Fast Hob': case 'Override Hob':
                                                if(obj.item==-1){
                                                    this.anim++
                                                    if(this.anim>=48){
                                                        this.anim=0
                                                        obj.grabEffect(this)
                                                    }
                                                }
                                            break
                                            case 'Oven': case 'Fast Oven':
                                                if(!obj.close()){
                                                    if(obj.item==-1){
                                                        this.anim++
                                                        if(this.anim>=48){
                                                            this.anim=0
                                                            obj.grabEffect(this)
                                                        }
                                                    }
                                                }
                                            break
                                            case 'Microwave': case 'Coffee Machine':
                                                if(obj.cycle==0){
                                                    if(obj.item==-1){
                                                        this.anim++
                                                        if(this.anim>=48){
                                                            this.anim=0
                                                            obj.grabEffect(this)
                                                        }
                                                    }
                                                }
                                            break
                                            case 'Prep Station': case 'Frozen Prep Station': case 'Silo':
                                                if(obj.item==-1&&this.item.component||obj.item!=-1&&obj.item.type==this.item.type&&obj.items<obj.base.items){
                                                    this.anim++
                                                    if(this.anim>=48){
                                                        this.anim=0
                                                        obj.grabEffect(this)
                                                    }
                                                }
                                            break
                                            case 'Stack Station':
                                                if(obj.item==-1||obj.item!=-1&&obj.items.length<obj.base.items-1){
                                                    this.anim++
                                                    if(this.anim>=48){
                                                        this.anim=0
                                                        obj.grabEffect(this)
                                                    }
                                                }
                                            break
                                            case 'Starter Sink': case 'Sink': case 'Soaking Sink': case 'Power Sink': case 'Rinsing Sink':
                                                if(!this.item.checkUtility('Water')){
                                                    if(obj.item==-1){
                                                        this.anim++
                                                        if(this.anim>=48){
                                                            this.anim=0
                                                            obj.grabEffect(this)
                                                        }
                                                    }
                                                }
                                            break
                                            case 'Wash Basin':
                                                if(!this.item.checkUtility('Water')){
                                                    if(obj.item==-1||obj.item!=-1&&obj.item.name==this.item.name&&obj.item.name=='Dirty Plate'&&obj.plates<obj.base.plates){
                                                        this.anim++
                                                        if(this.anim>=48){
                                                            this.anim=0
                                                            obj.grabEffect(this)
                                                        }
                                                    }
                                                }
                                            break
                                            case 'Dishwasher':
                                                if(obj.cycle==0){
                                                    if(!this.item.checkUtility('Water')){
                                                        if(obj.item==-1||obj.item!=-1&&obj.item.name==this.item.name&&obj.item.name=='Dirty Plate'&&obj.plates<obj.base.plates){
                                                            this.anim++
                                                            if(this.anim>=48){
                                                                this.anim=0
                                                                obj.grabEffect(this)
                                                            }
                                                        }
                                                    }
                                                }
                                            break
                                            case 'Starter Trash Bin': case 'Trash Bin': case 'Large Trash Bin':
                                                if(obj.trash<obj.base.trash&&this.item.trashable){
                                                    if(this.item.checkUtility('Trash')){
                                                        obj.trash++
                                                    }else{
                                                        this.anim++
                                                        if(this.anim>=48){
                                                            this.anim=0
                                                            this.item=-1
                                                            obj.trash++
                                                        }
                                                    }
                                                }
                                            break
                                            case 'Compost Bin':
                                                if(obj.trash<obj.base.trash&&this.item.trashable){
                                                    if(this.item.checkUtility('Trash')){
                                                        obj.trash++
                                                    }else{
                                                        this.anim++
                                                        if(this.anim>=48){
                                                            this.anim=0
                                                            this.item=-1
                                                            obj.trash++
                                                        }
                                                    }
                                                }
                                            break
                                            case 'Trash Can':
                                                if(this.item.trashable||this.item.name=='Trash Bag'||this.item.name=='Compost Bag'){
                                                    if(!this.item.checkUtility('Trash')){
                                                        this.anim++
                                                        if(this.anim>=48){
                                                            this.anim=0
                                                            this.item=-1
                                                        }
                                                    }
                                                }
                                            break
                                            case 'Breadsticks': case 'Cutlery': case 'Ketchup': case 'Mustard':
                                                if(this.item.name==obj.provide&&obj.items<obj.base.items){
                                                    this.anim++
                                                    if(this.anim>=48){
                                                        this.anim=0
                                                        obj.grabEffect(this)
                                                    }
                                                }
                                            break
                                            case 'Waffle Iron':
                                                if(obj.cycle==0){
                                                    if(obj.item==-1&&(this.item.name=='Batter'||this.item.name=='Chopped Potato'||this.item.name=='Mochi'||this.item.name=='Milk Batter')){
                                                        this.anim++
                                                        if(this.anim>=48){
                                                            this.anim=0
                                                            obj.grabEffect(this)
                                                        }
                                                    }
                                                }
                                            break
                                        }
                                        if(obj.spec.includes(1)&&this.item==-1){
                                            this.item=this.generateItem(obj.provide)
                                            this.item.fade.main=0
                                            this.anim=0
                                        }
                                        a=la
                                        b=lb
                                    }
                                }
                            }
                        }
                    }
                }
            break
            case 'Starter Hob': case 'Hob': case 'Fast Hob': case 'Override Hob':
                if(this.item!=-1){
                    let result=this.item.generalProcess([1,9],this.speed*this.buff[0])
                    for(let a=0,la=result.length;a<la;a++){
                        switch(result[a].type){
                            case 1: case 9:
                                this.item=this.generateItem(result[a].result)
                            break
                        }
                    }
                }
            break
            case 'Safe Hob':
                if(this.item!=-1){
                    let result=this.item.generalProcess([1],this.speed*this.buff[0])
                    for(let a=0,la=result.length;a<la;a++){
                        switch(result[a].type){
                            case 1:
                                this.item=this.generateItem(result[a].result)
                            break
                        }
                    }
                }
            break
            case 'Soaking Sink':
                if(this.item!=-1){
                    let result=this.item.generalProcess([4],0.25*this.buff[0])
                    for(let a=0,la=result.length;a<la;a++){
                        switch(result[a].type){
                            case 4:
                                this.item=this.generateItem(result[a].result)
                            break
                        }
                    }
                }
            break
            case 'Rinsing Sink':
                if(this.item!=-1){
                    this.item.generalProcessBar([4],0.5)
                }
            break
            case 'Oven': case 'Fast Oven':
                this.animSet.close=smoothAnim(this.animSet.close,this.close,0,1,5)
                if(this.item!=-1&&this.close){
                    let result=this.item.generalProcess([1,9],this.speed*this.buff[0])
                    for(let a=0,la=result.length;a<la;a++){
                        switch(result[a].type){
                            case 1: case 9:
                                this.item=this.generateItem(result[a].result)
                            break
                        }
                    }
                }
            break
            case 'Microwave':
                this.animSet.close=smoothAnim(this.animSet.close,this.cycle>0,0,1,5)
                if(this.cycle>0){
                    this.cycle-=this.buff[0]
                    if(this.item!=-1){
                        let result=this.item.generalProcessConstant([1,9],this.speed*(this.cycle==0?5:1)*this.buff[0])
                        for(let a=0,la=result.length;a<la;a++){
                            switch(result[a].type){
                                case 1: case 9:
                                    this.item=this.generateItem(result[a].result)
                                break
                            }
                        }
                    }
                }
            break
            case 'Dining Table': case 'Fancy Table': case 'Small Table': case 'Metal Table': case 'Simple Table':
                this.animSet.num=smoothAnim(this.animSet.num,this.plates.length>0,0,1,5)
                for(let a=0,la=this.animSet.phase.length;a<la;a++){
                    this.animSet.phase[a]=smoothAnim(this.animSet.phase[a],this.operation.phase==a&&this.occupied,0,1,5)
                }
                if(this.occupied){
                    let valid
                    for(let a=0,la=this.occupants.length;a<la;a++){
                        if(this.occupants[a].remove){
                            this.occupants.splice(a,1)
                            a--
                            la--
                        }
                    }
                    if(this.occupants.length==0){
                        this.occupied=false
                    }
                    switch(this.operation.phase){
                        case 0:
                            valid=true
                            for(let a=0,la=this.occupants.length;a<la;a++){
                                if(distPos(this,this.occupants[a])>(this.operation.timer>240?60:48)){
                                    valid=false
                                }
                            }
                            this.operation.timer++
                            if(valid){
                                for(let a=0,la=this.occupants.length;a<la;a++){
                                    this.occupants[a].stop=true
                                }
                                this.makeOrders()
                                this.parent.operation.dayManager.patience.restore+=60
                            }else if(this.operation.timer>300){
                                this.occupied=false
                                for(let a=0,la=this.occupants.length;a<la;a++){
                                    this.occupants[a].mode=-1
                                    this.occupants[a].follow=this.occupants[a].oldFollow
                                    this.occupants[a].speed=this.occupants[a].base.speed
                                }
                                this.occupants=[]
                            }
                        break
                        case 1:
                            this.operation.timer++
                            if(this.operation.timer>(this.name=='Small Table'?30:120)*this.operation.thinkMult){
                                this.operation.phase=2
                                this.patience.main=5400
                                this.patience.base=5400
                            }
                        break
                        case 2:
                            if(this.item!=-1&&this.item.name=='Breadsticks'){
                                this.item.fade.trigger=false
                                if(this.item.fade.main<=0){
                                    this.item=-1
                                    this.patience.restore=600
                                }
                            }
                            if(this.patience.restore>0){
                                this.patience.restore--
                                this.patience.main=min(this.patience.main+10,this.patience.base)
                            }
                            if(this.patience.main>0){
                                this.patience.main-=this.parent.operation.cardManager.hasCard('High Expectations')?1.25:1
                            }else{
                                this.occupied=false
                                for(let a=0,la=this.occupants.length;a<la;a++){
                                    this.occupants[a].fade.trigger=false
                                }
                                this.operation.phase=0
                                this.parent.operation.dayManager.failed(this.occupants.length,this.position.x,this.position.y-30)
                            }
                        break
                        case 3:
                            if(this.parent.operation.cardManager.hasCard('Pacing')){
                                valid=true
                                for(let a=0,la=this.occupants.length;a<la;a++){
                                    if(this.occupants[a].order.length>0){
                                        valid=false
                                    }
                                }
                                if(valid){
                                    this.operation.phase=5
                                    this.operation.timer=0
                                    this.operation.timerCap=0
                                    for(let a=0,la=this.occupants.length;a<la;a++){
                                        if(this.occupants[a].item!=-1){
                                            for(let b=0,lb=this.occupants[a].item.process.length;b<lb;b++){
                                                if(this.occupants[a].item.process[b].type==7){
                                                    this.operation.timerCap=max(this.operation.timerCap,this.occupants[a].item.process[b].timer)
                                                }
                                            }
                                        }
                                        if(this.occupants[a].side!=-1){
                                            for(let b=0,lb=this.occupants[a].item.process.length;b<lb;b++){
                                                if(this.occupants[a].item.process[b].type==7){
                                                    this.operation.timerCap=max(this.operation.timerCap,this.occupants[a].item.process[b].timer)
                                                }
                                            }
                                        }
                                    }
                                    if(this.parent.operation.cardManager.hasCard('Envy')){
                                        for(let b=0,lb=this.parent.entities.walls.length;b<lb;b++){
                                            for(let c=0,lc=this.parent.entities.walls[b].length;c<lc;c++){
                                                if(this.parent.entities.walls[b][c].table()&&this.parent.entities.walls[b][c].patience.main>0){
                                                    let bar=this.parent.entities.walls[b][c].patience.base*0.2
                                                    this.parent.entities.walls[b][c].patience.main=max(this.parent.entities.walls[b][c].patience.main-bar,min(this.parent.entities.walls[b][c].patience.main,bar))
                                                }
                                            }
                                        }
                                    }
                                }
                            }else{
                                for(let a=0,la=this.occupants.length;a<la;a++){
                                    if(this.occupants[a].item!=-1||this.occupants[a].side!=-1){
                                        this.operation.phase=4
                                        this.operation.timer=0
                                        this.operation.timerCap=0
                                        this.patience.main=900
                                        this.patience.base=900
                                        a=la
                                        if(this.parent.operation.cardManager.hasCard('Envy')){
                                            for(let b=0,lb=this.parent.entities.walls.length;b<lb;b++){
                                                for(let c=0,lc=this.parent.entities.walls[b].length;c<lc;c++){
                                                    if(this.parent.entities.walls[b][c].table()&&this.parent.entities.walls[b][c].patience.main>0){
                                                        let bar=this.parent.entities.walls[b][c].patience.base*0.2
                                                        this.parent.entities.walls[b][c].patience.main=max(this.parent.entities.walls[b][c].patience.main-bar,min(this.parent.entities.walls[b][c].patience.main,bar))
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                            if(this.item!=-1&&this.item.name=='Breadsticks'){
                                this.item.fade.trigger=false
                                if(this.item.fade.main<=0){
                                    this.item=-1
                                    this.patience.restore=600
                                }
                            }
                            if(this.patience.restore>0){
                                this.patience.restore--
                                this.patience.main=min(this.patience.main+10,this.patience.base)
                            }
                            if(this.patience.main>0){
                                this.patience.main-=this.parent.operation.cardManager.hasCard('High Expectations')?1.25:1
                            }else{
                                this.occupied=false
                                for(let a=0,la=this.occupants.length;a<la;a++){
                                    this.occupants[a].fade.trigger=false
                                }
                                this.operation.phase=0
                                this.parent.operation.dayManager.failed(this.occupants.length,this.position.x,this.position.y-30)
                            }
                        break
                        case 4:
                            valid=true
                            for(let a=0,la=this.occupants.length;a<la;a++){
                                if(this.occupants[a].order.length>0){
                                    valid=false
                                }
                            }
                            if(valid){
                                this.operation.phase=5
                                this.operation.timer=0
                                this.operation.timerCap=0
                                for(let a=0,la=this.occupants.length;a<la;a++){
                                    if(this.occupants[a].item!=-1){
                                        for(let b=0,lb=this.occupants[a].item.process.length;b<lb;b++){
                                            if(this.occupants[a].item.process[b].type==7){
                                                this.operation.timerCap=max(this.operation.timerCap,this.occupants[a].item.process[b].timer)
                                            }
                                        }
                                    }
                                    if(this.occupants[a].side!=-1){
                                        for(let b=0,lb=this.occupants[a].item.process.length;b<lb;b++){
                                            if(this.occupants[a].item.process[b].type==7){
                                                this.operation.timerCap=max(this.operation.timerCap,this.occupants[a].item.process[b].timer)
                                            }
                                        }
                                    }
                                }
                            }
                            if(this.item!=-1&&this.item.name=='Breadsticks'){
                                this.item.fade.trigger=false
                                if(this.item.fade.main<=0){
                                    this.item=-1
                                    this.patience.restore=600
                                }
                            }
                            if(this.patience.restore>0){
                                this.patience.restore--
                                this.patience.main=min(this.patience.main+10,this.patience.base)
                            }
                            if(this.patience.main>0){
                                this.patience.main-=this.parent.operation.cardManager.hasCard('High Expectations')?1.25:1
                            }else{
                                this.occupied=false
                                for(let a=0,la=this.occupants.length;a<la;a++){
                                    if(this.occupants[a].item!=-1){
                                        for(let b=0,lb=this.occupants[a].item.process.length;b<lb;b++){
                                            if(this.occupants[a].item.process[b].type==7){
                                                switch(this.occupants[a].item.process[b].result){
                                                    case 'Dirty Plate':
                                                        this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'Food Plate':'Dirty Plate'))
                                                    break
                                                    case 'Bone Plate':
                                                        this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'Bone Food Plate':'Bone Plate'))
                                                    break
                                                    case '2 Bone Plate':
                                                        this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'2 Bone Food Plate':'2 Bone Plate'))
                                                    break
                                                    case '3 Bone Plate':
                                                        this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'3 Bone Food Plate':'3 Bone Plate'))
                                                    break
                                                    case 'Lobster Plate':
                                                        this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'Lobster Food Plate':'Lobster Plate'))
                                                    break
                                                    case 'Board':
                                                        this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'Food Board':'Board'))
                                                    break
                                                }
                                            }
                                        }
                                        this.occupants[a].item=-1
                                    }
                                    if(this.occupants[a].side!=-1){
                                        for(let b=0,lb=this.occupants[a].side.process.length;b<lb;b++){
                                            if(this.occupants[a].side.process[b].type==7){
                                                switch(this.occupants[a].side.process[b].result){
                                                    case 'Dirty Plate':
                                                        this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'Food Plate':'Dirty Plate'))
                                                    break
                                                    case 'Bone Plate':
                                                        this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'Bone Food Plate':'Bone Plate'))
                                                    break
                                                    case '2 Bone Plate':
                                                        this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'2 Bone Food Plate':'2 Bone Plate'))
                                                    break
                                                    case '3 Bone Plate':
                                                        this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'3 Bone Food Plate':'3 Bone Plate'))
                                                    break
                                                    case 'Lobster Plate':
                                                        this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'Lobster Food Plate':'Lobster Plate'))
                                                    break
                                                    case 'Board':
                                                        this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'Food Board':'Board'))
                                                    break
                                                }
                                            }
                                        }
                                        this.occupants[a].side=-1
                                    }
                                    this.occupants[a].fade.trigger=false
                                }
                                this.operation.phase=0
                                this.parent.operation.dayManager.failed(this.occupants.length,this.position.x,this.position.y-30)
                            }
                        break
                        case 5:
                            this.operation.timer+=(this.parent.operation.cardManager.hasCard('Leisurely Eating')?0.25:1)
                            if(this.operation.timer==30&&this.orderPhase==1&&!this.operation.condiment){
                                let chosen=floor(random(0,this.occupants.length))
                                for(let a=0,la=this.occupants.length;a<la;a++){
                                    if(this.occupants[a].item!=-1&&this.occupants[a].item.name.includes('Hot Dog')){
                                        this.occupants[a].makeOrder(3,this.parent.operation.dishManager,a==chosen)
                                    }
                                    if(this.occupants[a].order.length>0){
                                        this.occupants[a].revealOrder()
                                        this.operation.condiment=true
                                        this.operation.phase=4
                                        this.operation.timer=0
                                        this.operation.timerCap=0
                                        this.patience.main=900
                                        this.patience.base=900
                                    }
                                }
                            }
                            if(this.operation.timer==30&&this.orderPhase==2&&!this.operation.condiment){
                                let chosen=floor(random(0,this.occupants.length))
                                for(let a=0,la=this.occupants.length;a<la;a++){
                                    if(this.occupants[a].item!=-1&&this.occupants[a].item.name.includes('Coffee')){
                                        this.occupants[a].makeOrder(4,this.parent.operation.dishManager,a==chosen)
                                    }
                                    if(this.occupants[a].order.length>0){
                                        this.occupants[a].revealOrder()
                                        this.operation.condiment=true
                                        this.operation.phase=4
                                        this.operation.timer=0
                                        this.operation.timerCap=0
                                        this.patience.main=900
                                        this.patience.base=900
                                    }
                                }
                            }
                            if(this.operation.phase==5){
                                if(this.item!=-1&&this.item.name=='Cutlery'){
                                    this.item.fade.trigger=false
                                    if(this.item.fade.main<=0){
                                        this.item=-1
                                        this.operation.timer=this.operation.timerCap*(this.name=='Small Table'?0.5:1)
                                    }
                                }
                                if(this.operation.timer>=this.operation.timerCap*(this.name=='Small Table'?0.5:1)){
                                    for(let a=0,la=this.occupants.length;a<la;a++){
                                        if(this.occupants[a].item!=-1){
                                            for(let b=0,lb=this.occupants[a].item.process.length;b<lb;b++){
                                                if(this.occupants[a].item.process[b].type==7){
                                                    switch(this.occupants[a].item.process[b].result){
                                                        case 'Dirty Plate':
                                                            this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'Food Plate':'Dirty Plate'))
                                                        break
                                                        case 'Bone Plate':
                                                            this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'Bone Food Plate':'Bone Plate'))
                                                        break
                                                        case '2 Bone Plate':
                                                            this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'2 Bone Food Plate':'2 Bone Plate'))
                                                        break
                                                        case '3 Bone Plate':
                                                            this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'3 Bone Food Plate':'3 Bone Plate'))
                                                        break
                                                        case 'Lobster Plate':
                                                            this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'Lobster Food Plate':'Lobster Plate'))
                                                        break
                                                        case 'Board':
                                                            this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'Food Board':'Board'))
                                                        break
                                                    }
                                                }
                                            }
                                            this.occupants[a].item=-1
                                        }
                                        if(this.occupants[a].side!=-1){
                                            for(let b=0,lb=this.occupants[a].side.process.length;b<lb;b++){
                                                if(this.occupants[a].side.process[b].type==7){
                                                    switch(this.occupants[a].side.process[b].result){
                                                        case 'Dirty Plate':
                                                            this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'Food Plate':'Dirty Plate'))
                                                        break
                                                        case 'Bone Plate':
                                                            this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'Bone Food Plate':'Bone Plate'))
                                                        break
                                                        case '2 Bone Plate':
                                                            this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'2 Bone Food Plate':'2 Bone Plate'))
                                                        break
                                                        case '3 Bone Plate':
                                                            this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'3 Bone Food Plate':'3 Bone Plate'))
                                                        break
                                                        case 'Lobster Plate':
                                                            this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'Lobster Food Plate':'Lobster Plate'))
                                                        break
                                                        case 'Board':
                                                            this.plates.push(this.generateItem(this.parent.operation.cardManager.hasCard('Picky Eating')&&floor(random(0,2))==0?'Food Board':'Board'))
                                                        break
                                                    }
                                                }
                                            }
                                            this.occupants[a].side=-1
                                        }
                                    }
                                    if(
                                        this.parent.operation.cardManager.hasCard('Buffet')&&floor(random(0,3))==0||
                                        this.parent.operation.cardManager.hasCard('Double Helpings')&&!this.parent.operation.cardManager.hasCard('Buffet')&&floor(random(0,5))==0&&!this.double
                                    ){
                                        this.double=true
                                    }else{
                                        this.orderPhase++
                                    }
                                    this.makeOrders()
                                }
                            }
                        break
                    }
                }
                if(this.item!=-1&&this.item.fade.main<=0&&!this.item.fade.trigger){
                    this.item=-1
                }
            break
            case 'Laborer':
                this.player.direction.main=180-this.direction.main
                if(this.parent.operation.dayManager.phase==1||this.parent.operation.dayManager.phase==2){
                    this.player.idle()
                }
            break
            case 'Grabber': case 'Levitating Grabber':
                if(this.anim<48){
                    this.anim++
                }else if(this.parent.operation.dayManager.phase==1||this.parent.operation.dayManager.phase==2){
                    let hand
                    if(this.item==-1){
                        hand={position:{x:this.position.x+lsin(this.direction.main)*this.handLen[0],y:this.position.y-lcos(this.direction.main)*this.handLen[0]}}
                    }else{
                        hand={position:{x:this.position.x-lsin(this.direction.main)*this.handLen[1],y:this.position.y+lcos(this.direction.main)*this.handLen[1]}}
                    }
                    for(let a=0,la=this.parent.entities.walls.length;a<la;a++){
                        for(let b=0,lb=this.parent.entities.walls[a].length;b<lb;b++){
                            let obj=this.parent.entities.walls[a][b]
                            if(obj!=this&&obj.checkIn(0,hand)){
                                switch(obj.name){
                                    case 'Starter Plates': case 'Plates': case 'Large Plates':
                                        if(this.item==-1&&obj.item!=-1){
                                            this.activating++
                                            if(this.activating>12){
                                                this.activating=0
                                                this.anim=0
                                                obj.grabEffect(this)
                                            }
                                        }else if(this.item!=-1&&this.item.name=='Plate'&&obj.plates<obj.base.plates){
                                            this.anim++
                                            if(this.anim>=96){
                                                this.anim=48
                                                obj.grabEffect(this)
                                            }
                                        }
                                    break
                                    case 'Pots':
                                        if(this.item==-1&&obj.item!=-1){
                                            this.activating++
                                            if(this.activating>12){
                                                this.activating=0
                                                this.anim=0
                                                obj.grabEffect(this)
                                            }
                                        }else if(this.item!=-1&&this.item.name=='Pot'&&obj.pots<obj.base.pots){
                                            this.anim++
                                            if(this.anim>=96){
                                                this.anim=48
                                                obj.grabEffect(this)
                                            }
                                        }
                                    break
                                    case 'Pans':
                                        if(this.item==-1&&obj.item!=-1){
                                            this.activating++
                                            if(this.activating>12){
                                                this.activating=0
                                                this.anim=0
                                                obj.grabEffect(this)
                                            }
                                        }else if(this.item!=-1&&this.item.name=='Pan'&&obj.pans<obj.base.pans){
                                            this.anim++
                                            if(this.anim>=96){
                                                this.anim=48
                                                obj.grabEffect(this)
                                            }
                                        }
                                    break
                                    case 'Boards':
                                        if(this.item==-1&&obj.item!=-1){
                                            this.activating++
                                            if(this.activating>12){
                                                this.activating=0
                                                this.anim=0
                                                obj.grabEffect(this)
                                            }
                                        }else if(this.item!=-1&&this.item.name=='Boards'&&obj.boards<obj.base.boards){
                                            this.anim++
                                            if(this.anim>=96){
                                                this.anim=48
                                                obj.grabEffect(this)
                                            }
                                        }
                                    break
                                    case 'Dish Rack': case 'Large Dish Rack':
                                        if(this.item==-1&&obj.item!=-1){
                                            this.activating++
                                            if(this.activating>12){
                                                this.activating=0
                                                this.anim=0
                                                obj.grabEffect(this)
                                            }
                                        }else if(this.item!=-1&&this.item.name=='Dirty Plate'&&obj.plates<obj.base.plates){
                                            this.anim++
                                            if(this.anim>=96){
                                                this.anim=48
                                                obj.grabEffect(this)
                                            }
                                        }
                                    break
                                    case 'Counter': case 'Freezer': case 'Cutting Board': case 'Rolling Board': case 'Portioning Board': case 'Swiss Army Board': case 'Levitating Counter':
                                    case 'Tin': case 'Tray': case 'Donut Tray': case 'Cupcake Stand':
                                    case 'Combiner': case 'Portioner': case 'Teleporter':
                                    case 'Display Stand':
                                        if(this.item==-1&&obj.item!=-1){
                                            this.activating++
                                            if(this.activating>12){
                                                this.activating=0
                                                this.anim=0
                                                obj.grabEffect(this)
                                            }
                                        }else if(this.item!=-1&&obj.item==-1&&this.item.fade.trigger){
                                            this.anim++
                                            if(this.anim>=96){
                                                this.anim=48
                                                obj.grabEffect(this)
                                            }
                                        }
                                    break
                                    case 'Dining Table': case 'Fancy Table': case 'Small Table': case 'Metal Table': case 'Simple Table':
                                        if(this.item==-1&&(obj.item!=-1||obj.plates.length>0)){
                                            this.activating++
                                            if(this.activating>12){
                                                this.activating=0
                                                this.anim=0
                                                obj.grabEffect(this)
                                            }
                                        }else if(this.item!=-1&&obj.item==-1&&this.item.fade.trigger){
                                            this.anim++
                                            if(this.anim>=96){
                                                this.anim=48
                                                obj.grabEffect(this)
                                            }
                                        }
                                    break
                                    case 'Grabber': case 'Levitating Grabber':
                                        if(this.item!=-1&&obj.item==-1){
                                            this.anim++
                                            if(this.anim>=96){
                                                this.anim=48
                                                obj.grabEffect(this)
                                            }
                                        }
                                    break
                                    case 'Mixer': case 'Heated Mixer': case 'Fast Mixer': case 'Conveyor Mixer':
                                    case 'Starter Hob': case 'Hob': case 'Safe Hob': case 'Fast Hob': case 'Override Hob':
                                        if(this.item==-1&&obj.item!=-1&&!obj.item.processGood){
                                            this.activating++
                                            if(this.activating>12){
                                                this.activating=0
                                                this.anim=0
                                                obj.grabEffect(this)
                                            }
                                        }else if(this.item!=-1&&obj.item==-1){
                                            this.anim++
                                            if(this.anim>=96){
                                                this.anim=48
                                                obj.grabEffect(this)
                                            }
                                        }
                                    break
                                    case 'Oven': case 'Fast Oven':
                                        if(!obj.close()){
                                            if(this.item==-1&&obj.item!=-1){
                                                this.activating++
                                                if(this.activating>12){
                                                    this.activating=0
                                                    this.anim=0
                                                    obj.grabEffect(this)
                                                }
                                            }else if(this.item!=-1&&obj.item==-1){
                                                this.anim++
                                                if(this.anim>=96){
                                                    this.anim=48
                                                    obj.grabEffect(this)
                                                }
                                            }
                                        }
                                    break
                                    case 'Microwave': case 'Coffee Machine':
                                        if(obj.cycle==0){
                                            if(this.item==-1&&obj.item!=-1){
                                                this.activating++
                                                if(this.activating>12){
                                                    this.activating=0
                                                    this.anim=0
                                                    obj.grabEffect(this)
                                                }
                                            }else if(this.item!=-1&&obj.item==-1){
                                                this.anim++
                                                if(this.anim>=96){
                                                    this.anim=48
                                                    obj.grabEffect(this)
                                                }
                                            }
                                        }
                                    break
                                    case 'Prep Station': case 'Frozen Prep Station': case 'Silo':
                                        if(this.item==-1&&obj.item!=-1){
                                            this.activating++
                                            if(this.activating>12){
                                                this.activating=0
                                                this.anim=0
                                                obj.grabEffect(this)
                                            }
                                        }else if(this.item!=-1){
                                            if(obj.item==-1&&this.item.component||obj.item!=-1&&obj.item.type==this.item.type&&obj.items<obj.base.items){
                                                this.anim++
                                                if(this.anim>=96){
                                                    this.anim=48
                                                    obj.grabEffect(this)
                                                }
                                            }
                                        }
                                    break
                                    case 'Stack Station':
                                        if(this.item==-1&&obj.item!=-1){
                                            this.activating++
                                            if(this.activating>12){
                                                this.activating=0
                                                this.anim=0
                                                obj.grabEffect(this)
                                            }
                                        }else if(this.item!=-1){
                                            if(obj.item==-1||obj.item!=-1&&obj.items.length<obj.base.items-1){
                                                this.anim++
                                                if(this.anim>=96){
                                                    this.anim=48
                                                    obj.grabEffect(this)
                                                }
                                            }
                                        }
                                    break
                                    case 'Starter Sink': case 'Sink': case 'Soaking Sink': case 'Power Sink': case 'Rinsing Sink':
                                        if(this.item==-1&&obj.item!=-1&&obj.item.name=='Plate'){
                                            this.activating++
                                            if(this.activating>12){
                                                this.activating=0
                                                this.anim=0
                                                obj.grabEffect(this)
                                            }
                                        }else if(this.item!=-1){
                                            if(!this.item.checkUtility('Water')){
                                                if(obj.item==-1){
                                                    this.anim++
                                                    if(this.anim>=96){
                                                        this.anim=48
                                                        obj.grabEffect(this)
                                                    }
                                                }
                                            }
                                        }
                                    break
                                    case 'Wash Basin':
                                        if(this.item==-1&&obj.item!=-1&&obj.item.name=='Plate'){
                                            this.activating++
                                            if(this.activating>12){
                                                this.activating=0
                                                this.anim=0
                                                obj.grabEffect(this)
                                            }
                                        }else if(this.item!=-1){
                                            if(!this.item.checkUtility('Water')){
                                                if(obj.item==-1||obj.item!=-1&&obj.item.name==this.item.name&&obj.item.name=='Dirty Plate'&&obj.plates<obj.base.plates){
                                                    this.anim++
                                                    if(this.anim>=96){
                                                        this.anim=48
                                                        obj.grabEffect(this)
                                                    }
                                                }
                                            }
                                        }
                                    break
                                    case 'Dishwasher':
                                        if(obj.cycle==0){
                                            if(this.item==-1&&obj.item!=-1&&obj.item.name=='Plate'){
                                                this.activating++
                                                if(this.activating>12){
                                                    this.activating=0
                                                    this.anim=0
                                                    obj.grabEffect(this)
                                                }
                                            }else if(this.item!=-1){
                                                if(!this.item.checkUtility('Water')){
                                                    if(obj.item==-1||obj.item!=-1&&obj.item.name==this.item.name&&obj.item.name=='Dirty Plate'&&obj.plates<obj.base.plates){
                                                        this.anim++
                                                        if(this.anim>=96){
                                                            this.anim=48
                                                            obj.grabEffect(this)
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    break
                                    case 'Starter Trash Bin': case 'Trash Bin': case 'Large Trash Bin':
                                        if(this.item==-1&&obj.trash==obj.base.trash){
                                            this.activating++
                                            if(this.activating>12){
                                                this.activating=0
                                                this.anim=0
                                                this.item=this.generateItem('Trash Bag')
                                                obj.trash=0
                                            }
                                        }else if(this.item!=-1&&obj.trash<obj.base.trash&&this.item.trashable){
                                            if(this.item.checkUtility('Trash')){
                                                obj.trash++
                                            }else{
                                                this.anim++
                                                if(this.anim>=96){
                                                    this.anim=48
                                                    this.item=-1
                                                    obj.trash++
                                                }
                                            }
                                        }
                                    break
                                    case 'Compost Bin':
                                        if(this.item==-1&&obj.trash==obj.base.trash){
                                            this.activating++
                                            if(this.activating>12){
                                                this.activating=0
                                                this.anim=0
                                                this.item=this.generateItem('Compost Bag')
                                                obj.trash=0
                                            }
                                        }else if(this.item!=-1&&obj.trash<obj.base.trash&&this.item.trashable){
                                            if(this.item.checkUtility('Trash')){
                                                obj.trash++
                                            }else{
                                                this.anim++
                                                if(this.anim>=96){
                                                    this.anim=48
                                                    this.item=-1
                                                    obj.trash++
                                                }
                                            }
                                        }
                                    break
                                    case 'Trash Can':
                                        if(this.item!=-1&&(this.item.trashable||this.item.name=='Trash Bag'||this.item.name=='Compost Bag')){
                                            if(!this.item.checkUtility('Trash')){
                                                this.anim++
                                                if(this.anim>=96){
                                                    this.anim=48
                                                    this.item=-1
                                                }
                                            }
                                        }
                                    break
                                    case 'Breadsticks': case 'Cutlery': case 'Ketchup': case 'Mustard':
                                        if(this.item==-1&&obj.items>0){
                                            this.activating++
                                            if(this.activating>12){
                                                this.activating=0
                                                obj.items--
                                                this.item=this.generateItem(obj.provide)
                                                this.anim=0
                                            }
                                        }else if(this.item!=-1&&this.item.name==obj.provide&&obj.items<obj.base.items){
                                            this.anim++
                                            if(this.anim>=96){
                                                this.anim=48
                                                obj.grabEffect(this)
                                            }
                                        }
                                    break
                                    case 'Waffle Iron':
                                        if(obj.cycle==0){
                                            if(this.item==-1&&obj.item!=-1&&obj.item.name!='Batter'&&obj.item.name!='Chopped Potato'&&obj.item.name!='Mochi'&&obj.item.name!='Milk Batter'){
                                                this.activating++
                                                if(this.activating>12){
                                                    this.activating=0
                                                    this.anim=0
                                                    obj.grabEffect(this)
                                                }
                                            }else if(this.item!=-1&&obj.item==-1&&(this.item.name=='Batter'||this.item.name=='Chopped Potato'||this.item.name=='Mochi'||this.item.name=='Milk Batter')){
                                                this.anim++
                                                if(this.anim>=96){
                                                    this.anim=48
                                                    obj.grabEffect(this)
                                                }
                                            }
                                        }
                                    break
                                }
                                if(obj.spec.includes(1)&&this.item==-1){
                                    this.item=this.generateItem(obj.provide)
                                    this.item.fade.main=0
                                    this.anim=0
                                }
                                a=la
                                b=lb
                            }
                        }
                    }
                }
            break
            case 'Combiner':
                if(this.parent.operation.dayManager.phase==1||this.parent.operation.dayManager.phase==2){
                    let hand={position:{x:this.position.x-lsin(this.direction.main)*this.handLen,y:this.position.y+lcos(this.direction.main)*this.handLen}}
                    for(let a=0,la=this.parent.entities.walls.length;a<la;a++){
                        for(let b=0,lb=this.parent.entities.walls[a].length;b<lb;b++){
                            let obj=this.parent.entities.walls[a][b]
                            if(obj!=this&&obj.checkIn(0,hand)){
                                switch(obj.name){
                                    case 'Counter': case 'Freezer': case 'Cutting Board': case 'Rolling Board': case 'Portioning Board': case 'Swiss Army Board': case 'Levitating Counter':
                                    case 'Mixer': case 'Heated Mixer': case 'Fast Mixer': case 'Conveyor Mixer':
                                    case 'Tin': case 'Tray': case 'Donut Tray': case 'Cupcake Stand':
                                    case 'Grabber': case 'Levitating Grabber': case 'Combiner': case 'Portioner': case 'Teleporter':
                                    case 'Starter Hob': case 'Hob': case 'Safe Hob': case 'Fast Hob': case 'Override Hob':
                                    case 'Stack Station':
                                    case 'Starter Sink': case 'Sink': case 'Soaking Sink': case 'Power Sink': case 'Rinsing Sink':
                                    case 'Display Stand':
                                        if(this.item!=-1&&obj.item!=-1&&this.item.fade.trigger&&this.item.checkCombine(obj.item)){
                                            this.anim+=2
                                            if(this.anim>=48){
                                                this.anim=0
                                                if(obj.item.attemptCombine(this.item)){
                                                    this.item=-1
                                                }
                                            }
                                        }
                                    break
                                    case 'Dining Table': case 'Fancy Table': case 'Small Table': case 'Metal Table': case 'Simple Table':
                                        if(this.item!=-1&&obj.item!=-1&&this.item.fade.trigger&&this.item.checkCombine(obj.item)){
                                            this.anim+=2
                                            if(this.anim>=48){
                                                this.anim=0
                                                if(obj.item.attemptCombine(this.item)){
                                                    this.item=-1
                                                }
                                            }
                                        }else if(this.item!=-1&&obj.plates.length>1&&this.item.fade.trigger&&this.item.checkCombine(obj.plates[0])){
                                            this.anim+=2
                                            if(this.anim>=48){
                                                this.anim=0
                                                if(obj.item.attemptCombine(this.item)){
                                                    this.item=-1
                                                }
                                            }
                                        }
                                    break
                                    case 'Oven': case 'Fast Oven':
                                        if(!obj.close()){
                                            if(this.item!=-1&&obj.item!=-1&&this.item.fade.trigger&&this.item.checkCombine(obj.item)){
                                                this.anim+=2
                                                if(this.anim>=48){
                                                    this.anim=0
                                                    if(obj.item.attemptCombine(this.item)){
                                                        this.item=-1
                                                    }
                                                }
                                            }
                                        }
                                    break
                                    case 'Microwave': case 'Coffee Machine':
                                        if(obj.cycle==0){
                                            if(this.item!=-1&&obj.item!=-1&&this.item.fade.trigger&&this.item.checkCombine(obj.item)){
                                                this.anim+=2
                                                if(this.anim>=48){
                                                    this.anim=0
                                                    if(obj.item.attemptCombine(this.item)){
                                                        this.item=-1
                                                    }
                                                }
                                            }
                                        }
                                    break
                                    case 'Wash Basin':
                                        if(this.item!=-1&&obj.item!=-1&&this.item.fade.trigger&&this.item.checkCombine(obj.item)&&obj.plates<=1){
                                            this.anim+=2
                                            if(this.anim>=48){
                                                this.anim=0
                                                if(obj.item.attemptCombine(this.item)){
                                                    this.item=-1
                                                }
                                            }
                                        }
                                    break
                                    case 'Dishwasher':
                                        if(obj.cycle==0){
                                            if(this.item!=-1&&obj.item!=-1&&this.item.fade.trigger&&this.item.checkCombine(obj.item)&&obj.plates<=1){
                                                this.anim+=2
                                                if(this.anim>=48){
                                                    this.anim=0
                                                    if(obj.item.attemptCombine(this.item)){
                                                        this.item=-1
                                                    }
                                                }
                                            }
                                        }
                                    break
                                }
                                if(obj.spec.includes(1)&&this.item==-1){
                                    this.item=this.generateItem(obj.provide)
                                    this.item.fade.main=0
                                    this.anim=0
                                }
                                a=la
                                b=lb
                            }
                        }
                    }
                }
            break
            case 'Portioner':
                if(this.parent.operation.dayManager.phase==1||this.parent.operation.dayManager.phase==2){
                    if(this.anim>0){
                        this.anim-=2
                    }else if(this.item==-1){
                        let hand={position:{x:this.position.x-lsin(this.direction.main)*this.handLen,y:this.position.y+lcos(this.direction.main)*this.handLen}}
                        for(let a=0,la=this.parent.entities.walls.length;a<la;a++){
                            for(let b=0,lb=this.parent.entities.walls[a].length;b<lb;b++){
                                let obj=this.parent.entities.walls[a][b]
                                if(obj!=this&&obj.checkIn(0,hand)){
                                    switch(obj.name){
                                        case 'Counter': case 'Freezer': case 'Cutting Board': case 'Rolling Board': case 'Portioning Board': case 'Swiss Army Board': case 'Levitating Counter':
                                        case 'Mixer': case 'Heated Mixer': case 'Fast Mixer': case 'Conveyor Mixer':
                                        case 'Tin': case 'Tray': case 'Donut Tray': case 'Cupcake Stand':
                                        case 'Grabber': case 'Levitating Grabber': case 'Combiner': case 'Portioner': case 'Teleporter':
                                        case 'Starter Hob': case 'Hob': case 'Safe Hob': case 'Fast Hob': case 'Override Hob':
                                        case 'Stack Station':
                                        case 'Starter Sink': case 'Sink': case 'Soaking Sink': case 'Power Sink': case 'Rinsing Sink':
                                        case 'Display Stand':
                                            if(obj.item!=-1){
                                                let result=obj.item.generalProcess([6],this.speed[2])
                                                for(let a=0,la=result.length;a<la;a++){
                                                    switch(result[a].type){
                                                        case 6:
                                                            this.item=this.generateItem(result[a].result)
                                                            this.anim=48
                                                            obj.item.portions--
                                                            if(obj.item.portions<=0){
                                                                obj.item=this.generateItem(result[a].leave)
                                                            }
                                                        break
                                                    }
                                                }
                                            }
                                        break
                                        case 'Dining Table': case 'Fancy Table': case 'Small Table': case 'Metal Table': case 'Simple Table':
                                            if(obj.item!=-1){
                                                let result=obj.item.generalProcess([6],this.speed)
                                                for(let a=0,la=result.length;a<la;a++){
                                                    switch(result[a].type){
                                                        case 6:
                                                            this.item=this.generateItem(result[a].result)
                                                            this.anim=48
                                                            obj.item.portions--
                                                            if(obj.item.portions<=0){
                                                                obj.item=this.generateItem(result[a].leave)
                                                            }
                                                        break
                                                    }
                                                }
                                            }else if(obj.plates.length>0){
                                                let result=obj.plates[0].generalProcess([6],this.speed)
                                                for(let a=0,la=result.length;a<la;a++){
                                                    switch(result[a].type){
                                                        case 6:
                                                            this.item=this.generateItem(result[a].result)
                                                            this.anim=48
                                                            obj.plates[0].portions--
                                                            if(obj.plates[0].portions<=0){
                                                                obj.plates[0]=this.generateItem(result[a].leave)
                                                            }
                                                        break
                                                    }
                                                }
                                            }
                                        break
                                        case 'Oven': case 'Fast Oven':
                                            if(!obj.close()){
                                                if(obj.item!=-1){
                                                    let result=obj.item.generalProcess([6],this.speed)
                                                    for(let a=0,la=result.length;a<la;a++){
                                                        switch(result[a].type){
                                                            case 6:
                                                                this.item=this.generateItem(result[a].result)
                                                                this.anim=48
                                                                obj.item.portions--
                                                                if(obj.item.portions<=0){
                                                                    obj.item=this.generateItem(result[a].leave)
                                                                }
                                                            break
                                                        }
                                                    }
                                                }
                                            }
                                        break
                                        case 'Microwave': case 'Coffee Machine':
                                            if(obj.cycle==0){
                                                if(obj.item!=-1){
                                                    let result=obj.item.generalProcess([6],this.speed)
                                                    for(let a=0,la=result.length;a<la;a++){
                                                        switch(result[a].type){
                                                            case 6:
                                                                this.item=this.generateItem(result[a].result)
                                                                this.anim=48
                                                                obj.item.portions--
                                                                if(obj.item.portions<=0){
                                                                    obj.item=this.generateItem(result[a].leave)
                                                                }
                                                            break
                                                        }
                                                    }
                                                }
                                            }
                                        break
                                        case 'Wash Basin':
                                            if(obj.item!=-1&&obj.plates<=1){
                                                let result=obj.item.generalProcess([6],this.speed)
                                                for(let a=0,la=result.length;a<la;a++){
                                                    switch(result[a].type){
                                                        case 6:
                                                            this.item=this.generateItem(result[a].result)
                                                            this.anim=48
                                                            obj.item.portions--
                                                            if(obj.item.portions<=0){
                                                                obj.item=this.generateItem(result[a].leave)
                                                            }
                                                        break
                                                    }
                                                }
                                            }
                                        break
                                        case 'Dishwasher':
                                            if(obj.cycle==0){
                                                if(obj.item!=-1&&obj.plates<=1){
                                                    let result=obj.item.generalProcess([6],this.speed)
                                                    for(let a=0,la=result.length;a<la;a++){
                                                        switch(result[a].type){
                                                            case 6:
                                                                this.item=this.generateItem(result[a].result)
                                                                this.anim=48
                                                                obj.item.portions--
                                                                if(obj.item.portions<=0){
                                                                    obj.item=this.generateItem(result[a].leave)
                                                                }
                                                            break
                                                        }
                                                    }
                                                }
                                            }
                                        break
                                    }
                                    if(obj.spec.includes(1)&&this.item==-1){
                                        this.item=this.generateItem(obj.provide)
                                        this.item.fade.main=0
                                        this.anim=0
                                    }
                                    a=la
                                    b=lb
                                }
                            }
                        }
                    }
                }
            break
            case 'Coffee Machine':
                this.animSet.cycle=smoothAnim(this.animSet.cycle,this.cycle>0,0,1,5)
                if(this.cycle>0){
                    this.cycle--
                    if(this.cycle<=0){
                        this.item=this.generateItem('Coffee')
                    }
                }
            break
            case 'Waffle Iron':
                this.animSet.close=smoothAnim(this.animSet.close,this.cycle>0,0,1,5)
                if(this.cycle>0){
                    this.cycle-=this.buff[0]
                    if(this.item!=-1){
                        let result=this.item.generalProcessConstant([10],this.speed*this.buff[0])
                        for(let a=0,la=result.length;a<la;a++){
                            switch(result[a].type){
                                case 10:
                                    this.item=this.generateItem(result[a].result)
                                break
                            }
                        }
                    }
                }
            break
            case 'Ice Cream':
                this.animSet.close=smoothAnim(this.animSet.close,this.close,0,1,5)
                this.provide=this.close?'Ice Cream V':'Ice Cream C'
            break
            case 'Buff Floor':
                if(this.timer.spawn>0){
                    this.timer.spawn--
                }else{
                    this.flash.push({x:random(-this.base.width*0.5,this.base.width*0.5),y:random(-this.base.height*0.5,this.base.height*0.5),fade:0,trigger:false,dir:random(0,360),size:random(0.5,1)})
                    this.timer.spawn=random(60,90)
                }
                for(let a=0,la=this.flash.length;a<la;a++){
                    if(this.flash[a].trigger){
                        this.flash[a].fade-=0.1
                        if(this.flash[a].fade<=0){
                            this.flash.splice(a,1)
                            a--
                            la--
                        }
                    }else{
                        this.flash[a].fade+=0.1
                        if(this.flash[a].fade>=1){
                            this.flash[a].trigger=true
                        }
                    }
                }
            break
        }
        this.direction.main=spinControl(this.direction.main)
        this.direction.goal=spinControl(this.direction.goal)
        this.direction.main=spinDirection(this.direction.main,this.direction.goal,15)
        if(this.item!=-1){
            this.item.parent=this
            this.item.parentClass=1
            this.item.update()
        }
        for(let a=0,la=this.colliders.main.length;a<la;a++){
            for(let b=0,lb=this.colliders.main[a][0].length;b<lb;b++){
                this.collide(this.colliders.main[a][1],this.colliders.main[a][0][b])
            }
        }
        if(this.removeMark){
            this.fade.trigger=false
            if(this.fade.main<=0){
                this.remove=true
            }
        }
    }
    checkIn(type,obj){
        switch(type){
            case 0:
                switch(this.name){
                    case 'Trash Can':
                    case 'Flour': case 'Nuts': case 'Potatoes': case 'Bonito': case 'Cocoa Powder': case 'Miso': case 'Rice':
                        return distPos(obj,this)<this.radius
                    case 'Small Table':
                        return distPos(obj,this)<this.radius+6
                    case 'Dining Table': case 'Fancy Table': case 'Metal Table': case 'Simple Table':
                        return inPointBox(obj,{position:this.position,width:this.width+12,height:this.height+12})
                    case 'Booking Desk':
                    case 'Grabber': case 'Levitating Grabber':
                        return inPointBox(obj,{position:this.position,width:max(this.width,this.width*0.75+this.height*0.25),height:max(this.width*0.25+this.height*0.75,this.height)})
                    case 'Starter Trash Bin':
                        return inPointBox(obj,{position:this.position,width:this.width+12,height:this.height+12})
                    case 'Trash Bin': case 'Large Trash Bin': case 'Compost Bin':
                        return inPointBox(obj,{position:this.position,width:this.width+8,height:this.height+8})
                    case 'Teleporter':
                    case 'Blueprint Cabinet': case 'Upgrade Cabinet': case 'Discount Cabinet': case 'Generator Cabinet': case 'Copy Cabinet':
                    case 'Cheese': case 'Butter': case 'Macaroni': case 'Chocolate': case 'Noodles': case 'Pasta Sheet': case 'Cinnamon': case 'Mozzarella': case 'Pickles': case 'Sprinkles':
                        return inPointBox(obj,{position:this.position,width:this.width+2,height:this.height+2})
                    case 'High Wall': case 'Wall':
                        return inPointBox(obj,{position:this.position,width:max(this.width,this.width*0.5+this.height*0.5),height:max(this.width*0.5+this.height*0.5,this.height)})
                    default:
                        return inPointBox(obj,this)
                }
        }
    }
    grabEffect(player){
        if(!this.removeMark&&!this.remove){
            switch(this.parent.operation.dayManager.phase){
                case 0:
                    switch(this.name){
                        case 'High Wall':
                            if(player.item!=-1&&player.item.name=='Crate'&&player.item.contain==findName('Drill Kit',types.wall)){
                                this.name='Wall'
                                this.type=findName(this.name,types.wall)
                                this.level=types.wall[this.type].level
                                player.item=-1
                                this.parent.reInsertWall(this)
                                return true
                            }
                        break
                        case 'Crate':
                            if(player.item==-1){
                                let send=this.generateItem('Crate')
                                send.contain=this.contain
                                player.item=send
                                this.parent.emptySpot(this)
                                this.remove=true
                                return true
                            }
                        break
                        case 'Blueprint':
                            if(player.item==-1){
                                let send=this.generateItem('Blueprint')
                                send.contain=this.contain
                                send.cost=this.cost
                                player.item=send
                                this.parent.emptySpot(this)
                                this.remove=true
                                return true
                            }
                        break
                        case 'Blueprint Cabinet': case 'Upgrade Cabinet': case 'Discount Cabinet': case 'Generator Cabinet':
                            if(player.item!=-1&&player.item.name=='Blueprint'&&this.contain==-1){
                                this.contain=player.item.contain
                                this.cost=player.item.cost
                                player.item=-1
                                return true
                            }else if(player.item==-1){
                                if(this.contain!=-1){
                                    let send=this.generateItem('Blueprint')
                                    send.contain=this.contain
                                    send.cost=this.cost
                                    player.item=send
                                    this.contain=-1
                                    if(player.tempItem!=-1&&player.tempItem.name=='Blueprint'){
                                        this.contain=player.tempItem.contain
                                        this.cost=player.tempItem.cost
                                    }
                                    return true
                                }else if(this.edit){
                                    let send=this.generateItem('Crate')
                                    send.contain=this.type
                                    player.item=send
                                    this.parent.emptySpot(this)
                                    this.remove=true
                                    return true
                                }
                            }
                        break
                        case 'Copy Cabinet':
                            if(player.item!=-1&&player.item.name=='Blueprint'&&this.contain==-1){
                                this.contain=player.item.contain
                                this.cost=player.item.cost
                                player.item=-1
                                return true
                            }else if(player.item!=-1&&player.item.name=='Blueprint'&&this.contain2==-1&&player.item.contain==this.contain){
                                this.contain2=player.item.contain
                                this.cost2=player.item.cost
                                player.item=-1
                                return true
                            }else if(player.item==-1){
                                if(this.contain2!=-1){
                                    let send=this.generateItem('Blueprint')
                                    send.contain=this.contain2
                                    send.cost=this.cost2
                                    player.item=send
                                    this.contain2=-1
                                    if(player.tempItem!=-1&&player.tempItem.name=='Blueprint'){
                                        this.contain2=player.tempItem.contain
                                        this.cost2=player.tempItem.cost
                                    }
                                    return true
                                }else if(this.contain!=-1){
                                    let send=this.generateItem('Blueprint')
                                    send.contain=this.contain
                                    send.cost=this.cost
                                    player.item=send
                                    this.contain=-1
                                    if(player.tempItem!=-1&&player.tempItem.name=='Blueprint'){
                                        this.contain=player.tempItem.contain
                                        this.cost=player.tempItem.cost
                                    }
                                    return true
                                }else if(this.edit){
                                    let send=this.generateItem('Crate')
                                    send.contain=this.type
                                    player.item=send
                                    this.parent.emptySpot(this)
                                    this.remove=true
                                    return true
                                }
                            }
                        break
                        case 'Trash Can':
                            if(player.item!=-1){
                                if(!player.item.checkUtility('Trash')){
                                    player.item=-1
                                }
                                return true
                            }
                        break
                        default:
                            if(this.edit&&player.item==-1){
                                let send=this.generateItem('Crate')
                                send.contain=this.type
                                player.item=send
                                this.parent.emptySpot(this)
                                this.remove=true
                                return true
                            }
                        break
                    }
                    if(this.edit&&player.item!=-1&&player.item.name=='Crate'&&!((this.name=='Blueprint Cabinet'||this.name=='Upgrade Cabinet'||this.name=='Discount Cabinet'||this.name=='Generator Cabinet')&&this.contain!=-1)){
                        if(player.item.contain==findName('Upgrade Kit',types.wall)){
                            if(types.wall[this.type].upgrade.length>0){
                                this.parent.emptySpot(this)
                                this.removeMark=true
                                player.item.contain=findName(randin(types.wall[this.type].upgrade),types.wall)
                                return true
                            }
                        }else if(player.item.contain==findName('Deconstruction Kit',types.wall)){
                            player.item=this.generateItem('Blueprint')
                            player.item.contain=this.type
                            player.item.cost=types.wall[player.item.contain].cost
                            return true
                        }else if(player.item.contain==findName('Sell Kit',types.wall)){
                            this.parent.emptySpot(this)
                            this.removeMark=true
                            player.item=-1
                            this.parent.operation.dayManager.payout(types.wall[this.type].cost,this.position.x,this.position.y)
                            return true
                        }
                    }
                break
                case 1: case 2:
                    switch(this.name){
                        case 'Starter Plates': case 'Plates': case 'Large Plates':
                            if(player.item!=-1&&player.item.name=='Plate'&&this.plates<this.base.plates){
                                if(this.plates==0){
                                    this.item=this.generateItem('Plate')
                                }
                                this.plates++
                                player.item=-1
                                return true
                            }else if(this.plates>0){
                                let temp=this.generateItem('Plate')
                                if(player.item==-1){
                                    player.item=temp
                                    this.plates--
                                }else{
                                    if(player.item.attemptCombine(temp)){
                                        this.plates--
                                    }
                                }
                                if(this.plates==0){
                                    this.item=-1
                                }
                                return true
                            }
                        break
                        case 'Pots':
                            if(player.item!=-1&&player.item.name=='Pot'&&this.pots<this.base.pots){
                                if(this.pots==0){
                                    this.item=this.generateItem('Pot')
                                }
                                this.pots++
                                player.item=-1
                                return true
                            }else if(this.pots>0){
                                let temp=this.generateItem('Pot')
                                if(player.item==-1){
                                    player.item=temp
                                    this.pots--
                                }else{
                                    if(player.item.attemptCombine(temp)){
                                        this.pots--
                                    }
                                }
                                if(this.pots==0){
                                    this.item=-1
                                }
                                return true
                            }
                        break
                        case 'Pans':
                            if(player.item!=-1&&player.item.name=='Pan'&&this.pans<this.base.pans){
                                if(this.pans==0){
                                    this.item=this.generateItem('Pan')
                                }
                                this.pans++
                                player.item=-1
                                return true
                            }else if(this.pans>0){
                                let temp=this.generateItem('Pan')
                                if(player.item==-1){
                                    player.item=temp
                                    this.pans--
                                }else{
                                    if(player.item.attemptCombine(temp)){
                                        this.pans--
                                    }
                                }
                                if(this.pans==0){
                                    this.item=-1
                                }
                                return true
                            }
                        break
                        case 'Boards':
                            if(player.item!=-1&&player.item.name=='Board'&&this.boards<this.base.boards){
                                if(this.boards==0){
                                    this.item=this.generateItem('Board')
                                }
                                this.boards++
                                player.item=-1
                                return true
                            }else if(this.boards>0){
                                let temp=this.generateItem('Board')
                                if(player.item==-1){
                                    player.item=temp
                                    this.boards--
                                }else{
                                    if(player.item.attemptCombine(temp)){
                                        this.boards--
                                    }
                                }
                                if(this.boards==0){
                                    this.item=-1
                                }
                                return true
                            }
                        break
                        case 'Dish Rack': case 'Large Dish Rack':
                            if(player.item!=-1&&player.item.name=='Dirty Plate'&&this.plates<this.base.plates){
                                if(this.plates==0){
                                    this.item=this.generateItem('Dirty Plate')
                                }
                                this.plates++
                                player.item=-1
                                return true
                            }else if(this.plates>0){
                                let temp=this.generateItem('Dirty Plate')
                                if(player.item==-1){
                                    player.item=temp
                                    this.plates--
                                }else{
                                    if(player.item.attemptCombine(temp)){
                                        this.plates--
                                    }
                                }
                                if(this.plates==0){
                                    this.item=-1
                                }
                                return true
                            }
                        break
                        case 'Counter': case 'Freezer': case 'Cutting Board': case 'Rolling Board': case 'Portioning Board': case 'Swiss Army Board': case 'Levitating Counter':
                        case 'Mixer': case 'Heated Mixer': case 'Fast Mixer':
                        case 'Starter Hob': case 'Hob': case 'Safe Hob': case 'Fast Hob': case 'Override Hob':
                        case 'Tin': case 'Tray': case 'Donut Tray': case 'Cupcake Stand':
                        case 'Display Stand':
                            if(player.item!=-1){
                                if(this.item!=-1){
                                    if(this.item.attemptCombine(player.item)){
                                        player.item=-1
                                        return true
                                    }else{
                                        let result=this.item.attemptDoubleCombine(player.item)
                                        if(result[0]){
                                            player.item=this.generateItem(result[1])
                                            return true
                                        }
                                    }
                                }else if(this.item==-1){
                                    this.item=player.item
                                    player.item=-1
                                    return true
                                }
                            }else if(player.item==-1){
                                if(this.item!=-1){
                                    player.item=this.item
                                    this.item=-1
                                    return true
                                }
                            }
                        break
                        case 'Conveyor Mixer': case 'Combiner': case 'Portioner':
                            if(player.item!=-1){
                                if(this.item!=-1){
                                    if(this.item.attemptCombine(player.item)){
                                        player.item=-1
                                        return true
                                    }else{
                                        let result=this.item.attemptDoubleCombine(player.item)
                                        if(result[0]){
                                            player.item=this.generateItem(result[1])
                                            return true
                                        }
                                    }
                                }else if(this.item==-1){
                                    this.item=player.item
                                    player.item=-1
                                    this.anim=0
                                    return true
                                }
                            }else if(player.item==-1){
                                if(this.item!=-1){
                                    player.item=this.item
                                    this.item=-1
                                    return true
                                }
                            }
                        break
                        case 'Grabber': case 'Levitating Grabber':
                            if(player.item!=-1){
                                if(this.item!=-1){
                                    if(this.item.attemptCombine(player.item)){
                                        player.item=-1
                                        return true
                                    }else{
                                        let result=this.item.attemptDoubleCombine(player.item)
                                        if(result[0]){
                                            player.item=this.generateItem(result[1])
                                            return true
                                        }
                                    }
                                }else if(this.item==-1){
                                    this.item=player.item
                                    player.item=-1
                                    this.anim=48
                                    return true
                                }
                            }else if(player.item==-1){
                                if(this.item!=-1){
                                    player.item=this.item
                                    this.item=-1
                                    return true
                                }
                            }
                        break
                        case 'Oven': case 'Fast Oven':
                            if(!this.close){
                                if(player.item!=-1){
                                    if(this.item!=-1){
                                        if(this.item.attemptCombine(player.item)){
                                            player.item=-1
                                            return true
                                        }
                                    }else if(this.item==-1){
                                        this.item=player.item
                                        player.item=-1
                                        return true
                                    }
                                }else if(player.item==-1){
                                    if(this.item!=-1){
                                        player.item=this.item
                                        this.item=-1
                                        return true
                                    }
                                }
                            }
                        break
                        case 'Microwave': case 'Coffee Machine':
                            if(this.cycle==0){
                                if(player.item!=-1){
                                    if(this.item!=-1){
                                        if(this.item.attemptCombine(player.item)){
                                            player.item=-1
                                            return true
                                        }
                                    }else if(this.item==-1){
                                        this.item=player.item
                                        player.item=-1
                                        return true
                                    }
                                }else if(player.item==-1){
                                    if(this.item!=-1){
                                        player.item=this.item
                                        this.item=-1
                                        return true
                                    }
                                }
                            }
                        break
                        case 'Prep Station': case 'Frozen Prep Station': case 'Silo':
                            if(player.item!=-1){
                                if(this.item!=-1){
                                    if(player.item.attemptCombine(this.item)){
                                        this.items--
                                        if(this.items==0){
                                            this.item=-1
                                        }
                                        return true
                                    }else if(player.item.type==this.item.type&&this.items<this.base.items){
                                        player.item=-1
                                        this.items++
                                        return true
                                    }
                                }else if(this.item==-1&&player.item.component){
                                    this.item=player.item
                                    player.item=-1
                                    this.items=1
                                    return true
                                }
                            }else if(player.item==-1){
                                if(this.item!=-1){
                                    this.items--
                                    if(this.items==0){
                                        player.item=this.item
                                        this.item=-1
                                    }else{
                                        player.item=this.copySelfItem()
                                    }
                                    return true
                                }
                            }
                        break
                        case 'Stack Station':
                            if(player.item!=-1){
                                if(this.item!=-1){
                                    if(this.item.attemptCombine(player.item)){
                                        player.item=-1
                                        return true
                                    }else if(this.items.length<this.base.items-1){
                                        this.items.push(this.item)
                                        this.item=player.item
                                        player.item=-1
                                        return true
                                    }
                                }else if(this.item==-1){
                                    this.item=player.item
                                    player.item=-1
                                    return true
                                }
                            }else if(player.item==-1){
                                if(this.item!=-1){
                                    player.item=this.item
                                    if(this.items.length>0){
                                        this.item=last(this.items)
                                        this.items.splice(this.items.length-1,1)
                                    }else{
                                        this.item=-1
                                    }
                                    return true
                                }
                            }
                        break
                        case 'Starter Sink': case 'Sink':  case 'Soaking Sink': case 'Power Sink': case 'Rinsing Sink':
                            if(player.item!=-1){
                                if(player.item.checkUtility('Water')){
                                    return true
                                }else{
                                    if(this.item!=-1){
                                        if(this.item.attemptCombine(player.item)){
                                            player.item=-1
                                            return true
                                        }
                                    }else if(this.item==-1){
                                        this.item=player.item
                                        player.item=-1
                                        return true
                                    }
                                }
                            }else if(player.item==-1){
                                if(this.item!=-1){
                                    player.item=this.item
                                    this.item=-1
                                    return true
                                }
                            }
                        break
                        case 'Wash Basin':
                            if(player.item!=-1){
                                if(player.item.checkUtility('Water')){
                                    return true
                                }else{
                                    if(this.item!=-1){
                                        if(player.item.attemptCombine(this.item)){
                                            if(this.plates>1){
                                                this.plates--
                                            }else{
                                                this.item=-1
                                                this.plates=0
                                            }
                                            return true
                                        }else if(player.item.name==this.item.name&&this.item.name=='Dirty Plate'&&this.plates<this.base.plates){
                                            player.item=-1
                                            this.plates++
                                            return true
                                        }
                                    }else if(this.item==-1){
                                        this.item=player.item
                                        player.item=-1
                                        if(this.item.name=='Dirty Plate'){
                                            this.plates=1
                                            this.washed=true
                                        }
                                        return true
                                    }
                                }
                            }else{
                                if(this.plates>1){
                                    let temp=this.generateItemType(this.item.type)
                                    if(player.item==-1){
                                        player.item=temp
                                        this.plates--
                                    }else{
                                        if(player.item.attemptCombine(temp)){
                                            this.plates--
                                        }
                                    }
                                    return true
                                }else if(this.item!=-1){
                                    player.item=this.item
                                    this.item=-1
                                    this.plates=0
                                    return true
                                }
                            }
                        break
                        case 'Dishwasher':
                            if(this.cycle==0){
                                if(player.item!=-1){
                                    if(player.item.checkUtility('Water')){
                                        return true
                                    }else{
                                        if(this.item!=-1){
                                            if(player.item.attemptCombine(this.item)){
                                                if(this.plates>1){
                                                    this.plates--
                                                }else{
                                                    this.item=-1
                                                    this.plates=0
                                                }
                                                return true
                                            }else if(player.item.name==this.item.name&&this.item.name=='Dirty Plate'&&this.plates<this.base.plates){
                                                player.item=-1
                                                this.plates++
                                                return true
                                            }
                                        }else if(this.item==-1){
                                            this.item=player.item
                                            player.item=-1
                                            if(this.item.name=='Dirty Plate'){
                                                this.plates=1
                                                this.washed=true
                                            }
                                            return true
                                        }
                                    }
                                }else{
                                    if(this.plates>1){
                                        let temp=this.generateItemType(this.item.type)
                                        if(player.item==-1){
                                            player.item=temp
                                            this.plates--
                                        }else{
                                            if(player.item.attemptCombine(temp)){
                                                this.plates--
                                            }
                                        }
                                        return true
                                    }else if(this.item!=-1){
                                        player.item=this.item
                                        this.item=-1
                                        this.plates=0
                                        return true
                                    }
                                }
                            }
                        break
                        case 'Starter Trash Bin': case 'Trash Bin': case 'Large Trash Bin':
                            if(player.item!=-1&&this.trash<this.base.trash&&player.item.trashable){
                                if(!player.item.checkUtility('Trash')){
                                    player.item=-1
                                }
                                this.trash++
                                return true
                            }else if(player.item==-1&&this.trash>0){
                                player.item=this.generateItem('Trash Bag')
                                this.trash=0
                                return true
                            }
                        break
                        case 'Compost Bin':
                            if(player.item!=-1&&this.trash<this.base.trash&&player.item.trashable){
                                if(!player.item.checkUtility('Trash')){
                                    player.item=-1
                                }
                                this.trash++
                                return true
                            }else if(player.item==-1&&this.trash>0){
                                player.item=this.generateItem('Compost Bag')
                                this.trash=0
                                return true
                            }
                        break
                        case 'Trash Can':
                            if(player.item!=-1&&(player.item.trashable||player.item.name=='Trash Bag'||player.item.name=='Compost Bag')){
                                if(!player.item.checkUtility('Trash')){
                                    player.item=-1
                                }
                                return true
                            }
                        break
                        case 'Dining Table': case 'Fancy Table': case 'Small Table': case 'Metal Table': case 'Simple Table':
                            if(player.item!=-1){
                                if(this.operation.phase!=5||player.item.name=='Cutlery'&&this.item==-1&&this.plates.length<=0){
                                    if(this.item!=-1){
                                        if(this.item.attemptCombine(player.item)){
                                            player.item=-1
                                            return true
                                        }
                                    }else if(this.item==-1&&this.plates.length<=0){
                                        this.item=player.item
                                        player.item=-1
                                        return true
                                    }
                                }
                            }else if(player.item==-1){
                                if(this.item!=-1){
                                    player.item=this.item
                                    this.item=-1
                                    return true
                                }else if(this.plates.length>0){
                                    player.item=this.plates[0]
                                    this.plates.splice(0,1)
                                    return true
                                }else if(player.follower!=-1&&player.follower.mode!=2&&!this.occupied){
                                    this.occupy(player.follower)
                                }
                            }
                        break
                        case 'Breadsticks': case 'Cutlery': case 'Ketchup': case 'Mustard':
                            if(player.item!=-1&&player.item.name==this.provide&&this.items<this.base.items){
                                this.items++
                                player.item=-1
                                return true
                            }else if(this.items>0){
                                let temp=this.generateItem(this.provide)
                                if(player.item==-1){
                                    player.item=temp
                                    this.items--
                                }else{
                                    if(player.item.attemptCombine(temp)){
                                        this.items--
                                    }
                                }
                                return true
                            }
                        break
                        case 'Waffle Iron':
                            if(this.cycle==0){
                                if(player.item!=-1){
                                    if(this.item!=-1){
                                        if(player.item.attemptCombine(this.item)){
                                            this.item=-1
                                            return true
                                        }
                                    }else if(this.item==-1&&(player.item.name=='Batter'||player.item.name=='Chopped Potato'||player.item.name=='Mochi'||player.item.name=='Milk Batter')){
                                        this.item=player.item
                                        player.item=-1
                                        return true
                                    }
                                }else if(player.item==-1){
                                    if(this.item!=-1){
                                        player.item=this.item
                                        this.item=-1
                                        return true
                                    }
                                }
                            }
                        break
                        case 'Teleporter':
                            if(player.item!=-1){
                                if(this.item!=-1){
                                    if(this.item.attemptCombine(player.item)){
                                        player.item=-1
                                        return true
                                    }else{
                                        let result=this.item.attemptDoubleCombine(player.item)
                                        if(result[0]){
                                            player.item=this.generateItem(result[1])
                                        }
                                    }
                                }else if(this.item==-1){
                                    let possible=[]
                                    for(let a=0,la=this.parent.entities.walls.length;a<la;a++){
                                        for(let b=0,lb=this.parent.entities.walls[a].length;b<lb;b++){
                                            if(this.parent.entities.walls[a][b].name=='Teleporter'&&this.parent.entities.walls[a][b].item==-1&&this.parent.entities.walls[a][b].index!=this.index){
                                                possible.push(this.parent.entities.walls[a][b])
                                            }
                                        }
                                    }
                                    if(possible.length>0){
                                        randin(possible).item=player.item
                                    }else{
                                        this.item=player.item
                                    }
                                    player.item=-1
                                    return true
                                }
                            }else if(player.item==-1){
                                if(this.item!=-1){
                                    player.item=this.item
                                    this.item=-1
                                    return true
                                }
                            }
                        break
                    }
                    if(this.spec.includes(1)){
                        let temp=this.generateItem(this.provide)
                        if(player.item==-1){
                            player.item=temp
                            return true
                        }else{
                            if(player.item.attemptCombine(temp)){
                                return true
                            }else if(player.item.type==temp.type){
                                player.item=-1
                                return true
                            }
                        }
                    }
                break
            }
        }
        return false
    }
    processEffect(player){
        if(!this.removeMark&&!this.remove){
            switch(this.parent.operation.dayManager.phase){
                case 0:
                    switch(this.name){
                        case 'Blueprint':
                            if(this.item!=-1){
                                if(this.parent.operation.dayManager.hasCurrency(this.cost)){
                                    let result=this.item.generalProcess([8],1)
                                    for(let a=0,la=result.length;a<la;a++){
                                        switch(result[a].type){
                                            case 8:
                                                if(player.item==-1){
                                                    let send=this.generateItem('Crate')
                                                    send.contain=this.contain
                                                    player.item=send
                                                    this.parent.operation.dayManager.loseCurrency(this.cost)
                                                    if(this.parent.operation.cardManager.hasCard('Extra Stock')){
                                                        this.item.resetProcess([8])
                                                    }else{
                                                        this.parent.emptySpot(this)
                                                        this.remove=true
                                                    }
                                                }
                                            break
                                        }
                                    }
                                    return true
                                }
                            }
                        break
                        case 'Option':
                            if(this.item!=-1){
                                if(this.parent.operation.dayManager.hasCurrency([0,0,this.parent.reroll.cost*(this.parent.operation.cardManager.hasCard('Gambler')?0.6:1),0][this.contain])){
                                    let result=this.item.generalProcess([8],1)
                                    for(let a=0,la=result.length;a<la;a++){
                                        switch(result[a].type){
                                            case 8:
                                                switch(this.contain){
                                                    case 0:
                                                        this.parent.operation.dayManager.beginDay()
                                                    break
                                                    case 1:
                                                        this.parent.operation.dayManager.beginPractice()
                                                    break
                                                    case 2:
                                                        this.parent.operation.dayManager.loseCurrency(this.parent.reroll.cost*(this.parent.operation.cardManager.hasCard('Gambler')?0.6:1))
                                                        this.parent.reroll.cost+=10
                                                        this.parent.rerollBlueprints()
                                                    break
                                                }
                                            break
                                        }
                                    }
                                    return true
                                }
                            }
                        break
                    }
                break
                case 1: case 2:
                    switch(this.name){
                        case 'Option':
                            if(this.item!=-1){
                                if(this.parent.operation.dayManager.hasCurrency([0,0,this.parent.reroll.cost*(this.parent.operation.cardManager.hasCard('Gambler')?0.6:1),0][this.contain])){
                                    let result=this.item.generalProcess([8],1)
                                    for(let a=0,la=result.length;a<la;a++){
                                        switch(result[a].type){
                                            case 8:
                                                switch(this.contain){
                                                    case 3:
                                                        this.parent.operation.dayManager.endPractice()
                                                    break
                                                }
                                            break
                                        }
                                    }
                                    return true
                                }
                            }
                        break
                        case 'Starter Sink': case 'Sink': case 'Soaking Sink': case 'Wash Basin': case 'Power Sink': case 'Rinsing Sink':
                            if(this.item!=-1){
                                this.item.moved=false
                                let result=this.item.generalProcess([4],this.speed*this.buff[0])
                                for(let a=0,la=result.length;a<la;a++){
                                    switch(result[a].type){
                                        case 4:
                                            this.item=this.generateItem(result[a].result)
                                        break
                                    }
                                }
                                if(this.item.moved){
                                    return true
                                }
                            }
                        break
                        case 'Counter': case 'Freezer': case 'Cutting Board': case 'Portioning Board': case 'Swiss Army Board': case 'Rolling Board': case 'Levitating Counter':
                        case 'Mixer': case 'Heated Mixer': case 'Fast Mixer': case 'Conveyor Mixer':
                        case 'Tin': case 'Tray': case 'Donut Tray': case 'Cupcake Stand':
                        case 'Grabber': case 'Levitating Grabber': case 'Combiner': case 'Portioner':
                            if(this.item!=-1){
                                this.item.moved=false
                                let result=this.item.generalProcess([2],this.speed[0]*this.buff[0])
                                for(let a=0,la=result.length;a<la;a++){
                                    switch(result[a].type){
                                        case 2:
                                            this.item=this.generateItem(result[a].result)
                                        break
                                    }
                                }
                                result=this.item.generalProcess([3],this.speed[1]*this.buff[0])
                                for(let a=0,la=result.length;a<la;a++){
                                    switch(result[a].type){
                                        case 3:
                                            this.item=this.generateItem(result[a].result)
                                        break
                                    }
                                }
                                if(this.item.moved){
                                    return true
                                }
                            }
                        break
                        case 'Starter Hob': case 'Hob': case 'Fast Hob': case 'Safe Hob':
                            if(this.item!=-1){
                                this.item.moved=false
                                let result=this.item.generalProcess([2,3],1)
                                for(let a=0,la=result.length;a<la;a++){
                                    switch(result[a].type){
                                        case 2:
                                            this.item=this.generateItem(result[a].result)
                                        break
                                        case 3:
                                            this.item=this.generateItem(result[a].result)
                                        break
                                    }
                                }
                                if(this.item.moved){
                                    return true
                                }
                            }
                        break
                        case 'Override Hob':
                            if(this.item!=-1){
                                this.item.moved=false
                                let result=this.item.generalProcess([1,9],this.speed*2*this.buff[0])
                                for(let a=0,la=result.length;a<la;a++){
                                    switch(result[a].type){
                                        case 1: case 9:
                                            this.item=this.generateItem(result[a].result)
                                        break
                                    }
                                }
                                if(this.item.moved){
                                    return true
                                }
                                result=this.item.generalProcess([2,3],this.buff[0])
                                for(let a=0,la=result.length;a<la;a++){
                                    switch(result[a].type){
                                        case 2:
                                            this.item=this.generateItem(result[a].result)
                                        break
                                        case 3:
                                            this.item=this.generateItem(result[a].result)
                                        break
                                    }
                                }
                                if(this.item.moved){
                                    return true
                                }
                            }
                        break
                        case 'Booking Desk':
                            if(this.item!=-1){
                                if(this.parent.operation.dayManager.spawners.length>0&&this.parent.operation.dayManager.time.main<this.parent.operation.dayManager.time.end){
                                    let result=this.item.generalProcess([8],1)
                                    for(let a=0,la=result.length;a<la;a++){
                                        switch(result[a].type){
                                            case 8:
                                                this.parent.operation.dayManager.booking(this.position.x,this.position.y)
                                                this.item.resetProcess([8])
                                            break
                                        }
                                    }
                                    return true
                                }
                            }
                        break
                    }
                    if(this.item!=-1&&player.item==-1&&player.id!=-1&&this.name!='Oven'&&this.name!='Fast Oven'&&this.name!='Microwave'&&!this.table()&&this.name!='Coffee Machine'&&this.name!='Waffle Iron'){
                        this.item.moved=false
                        let result=this.item.generalProcess([6],this.name=='Portioning Board'||this.name=='Swiss Army Board'?3:1)
                        for(let a=0,la=result.length;a<la;a++){
                            switch(result[a].type){
                                case 6:
                                    player.item=this.generateItem(result[a].result)
                                    this.item.portions--
                                    if(this.item.portions<=0){
                                        this.item=this.generateItem(result[a].leave)
                                    }
                                break
                            }
                        }
                        if(this.item.moved){
                            return true
                        }
                    }
                break
            }
        }
        return false
    }
    interactEffect(player){
        if(!this.removeMark&&!this.remove){
            switch(this.parent.operation.dayManager.phase){
                case 0:
                    switch(this.name){
                        default:
                            if(this.edit&&player.item==-1){
                                this.rotate()
                            }
                        break
                    }
                break
                case 1: case 2:
                    switch(this.name){
                        case 'Starter Sink': case 'Sink': case 'Soaking Sink': case 'Wash Basin': case 'Power Sink': case 'Rinsing Sink':
                            if(player.item!=-1){
                                player.item.checkUtility('Water')
                            }
                        break
                        case 'Dishwasher':
                            if(this.cycle<=0){
                                this.cycle=600
                            }
                        break
                        case 'Starter Trash Bin': case 'Trash Bin': case 'Large Trash Bin': case 'Trash Can': case 'Compost Bin':
                            if(player.item!=-1&&this.trash<this.base.trash){
                                if(player.item.checkUtility('Trash')){
                                    this.trash++
                                }
                            }
                        break
                        case 'Fast Oven': case 'Oven':
                            this.close=!this.close
                        break
                        case 'Dining Table': case 'Fancy Table': case 'Small Table': case 'Metal Table': case 'Simple Table':
                            if(!this.occupied){
                                if(this.item==-1&&player.follower!=-1&&player.follower.mode==1){
                                    this.occupy(player.follower)
                                    player.follower=-1
                                }
                            }else{
                                this.takeOrder()
                            }
                        break
                        case 'Microwave':
                            if(this.cycle<=0){
                                this.cycle=300
                            }
                        break
                        case 'Ordering Terminal':
                            let possible=[]
                            for(let a=0,la=this.parent.entities.walls.length;a<la;a++){
                                for(let b=0,lb=this.parent.entities.walls[a].length;b<lb;b++){
                                    if(this.parent.entities.walls[a][b].table()&&this.parent.entities.walls[a][b].operation.phase==2){
                                        possible.push(this.parent.entities.walls[a][b])
                                    }
                                }
                            }
                            if(possible.length>0){
                                randin(possible).takeOrder()
                            }
                        break
                        case 'Coffee Machine':
                            if(this.cycle<=0&&this.item==-1){
                                this.cycle=180
                            }
                        break
                        case 'Waffle Iron':
                            if(this.cycle<=0){
                                this.cycle=120
                            }
                        break
                        case 'Ice Cream':
                            this.close=!this.close
                        break
                        case 'Teleporter':
                            if(this.item!=-1){
                                let possible=[]
                                for(let a=0,la=this.parent.entities.walls.length;a<la;a++){
                                    for(let b=0,lb=this.parent.entities.walls[a].length;b<lb;b++){
                                        if(this.parent.entities.walls[a][b].name=='Teleporter'&&this.parent.entities.walls[a][b].item==-1){
                                            possible.push(this.parent.entities.walls[a][b])
                                        }
                                    }
                                }
                                if(possible.length>0){
                                    randin(possible).item=this.item
                                    this.item=-1
                                }
                            }else{
                                let possible=[]
                                for(let a=0,la=this.parent.entities.walls.length;a<la;a++){
                                    for(let b=0,lb=this.parent.entities.walls[a].length;b<lb;b++){
                                        if(this.parent.entities.walls[a][b].name=='Teleporter'&&this.parent.entities.walls[a][b].item!=-1){
                                            possible.push(this.parent.entities.walls[a][b])
                                        }
                                    }
                                }
                                if(possible.length>0){
                                    let target=randin(possible)
                                    this.item=target.item
                                    target.item=-1
                                }
                            }
                        break
                    }
                break
            }
        }
        return false
    }
    collide(type,obj){
        switch(type){
            case 0:
                switch(this.name){
                    case 'Trash Can': case 'Flour': case 'Nuts': case 'Potatoes': case 'Bonito': case 'Cocoa Powder': case 'Miso': case 'Rice': case 'Small Table': case 'Laborer':
                        if(distPos(this,obj)<this.radius+obj.radius){
                            let dir=dirPos(this,obj)
                            let over=this.radius+obj.radius-distPos(this,obj)
                            obj.position.x+=over*lsin(dir)
                            obj.position.y+=over*lcos(dir)
                        }
                    break
                    case 'Buff Floor':
                        if(inCircleBox(obj,this)){
                            obj.timer.buff=5
                        }
                    break
                    default:
                        if(inCircleBox(obj,this)){
                            switch(this.type){
                                default:
                                    let basis={x:constrain(obj.position.x,this.position.x-this.width/2-(this.redundant[3]?obj.radius:0),this.position.x+this.width/2+(this.redundant[2]?obj.radius:0)),y:constrain(obj.position.y,this.position.y-this.height/2-(this.redundant[1]?obj.radius:0),this.position.y+this.height/2+(this.redundant[0]?obj.radius:0))}
                                    let dir=dirPos({position:basis},obj)
                                    obj.position.x=basis.x+lsin(dir)*obj.radius
                                    obj.position.y=basis.y+lcos(dir)*obj.radius
                                break
                            }
                        }
                    break
                }
            break
        }
    }
}