class shape {
    constructor(name){
        this.name=name;
    }
    area(){
       return "Area calculation not implemented for generic shape.";
    }
}
class circle extends shape{
    constructor (name,radius) {
        super(name);
        this.radius=radius;
    }
    area(){
        return Math.PI *this.radius*this.radius
    }
}
class rectangle extends shape{
    constructor (name,width,height){
        super(name);
        this.width =width;
        this.height = height;
    }
    area(){
        return this.width*this.height
    }

}
class triangle extends shape {
    constructor (name,base,height){
        super(name);
        this.base =base;
        this.height= height;
    }
    area(){
           return (this.base * this.height)/2
    }
 
}
let circle= new circle("circle", 5);
let rectangle=new rectangle ("rectangle",4,3);
let triangle =new triangle("triangle",3,4);
let genericShape= new shape("generic shape");


console.log("area of circle:", circle.area());
console.log("area of rectangle:", rectangle.area());
console.log("area of triangle:", triangle.area());
console.log(genericShape.area());


