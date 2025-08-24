import qs from "qs"

export class ApiFeature {
    constructor(mongooseQuery , searchQuery) {
        this.mongooseQuery = mongooseQuery
        this.searchQuery = searchQuery
    }

    pagination(){
      let pageNumber =  this.searchQuery.page * 1 || 1
      if(pageNumber < 1) pageNumber = 1
      this.pageNumber = pageNumber
      let limit = parseInt(this.searchQuery.limit)  || 4
      this.limit = limit
    //   console.log(this.searchQuery);
      let skip = (parseInt(pageNumber) - 1) * limit
      this.mongooseQuery.skip(skip).limit(limit)

      return this
    }

    filter(req){
      
        const parsedQuery = qs.parse(req._parsedUrl.query);
        this.searchQuery = parsedQuery

        let filterObj = structuredClone(this.searchQuery);
        filterObj = JSON.stringify(filterObj)
        filterObj = filterObj.replace( /(gt|gte|lt|lte)/g , val => "$" + val)
        filterObj = JSON.parse(filterObj)

        let excludedFields = ["page" , "limit" , "fields" , "sort" , "search"]
        excludedFields.forEach(el => delete filterObj[el])

        this.mongooseQuery.find(filterObj)
        return this
    }

    sort(){
        if (this.searchQuery.sort){
            
            let sortby = this.searchQuery.sort.split(",").join(" ")
            this.mongooseQuery.sort(sortby)
        }
        return this
    }


    fields(){
        if(this.searchQuery.fields){
            let fields = this.searchQuery.fields.split(",").join(" ")
            this.mongooseQuery.select(fields)
        }
        return this
    }

    search(){
        if(this.searchQuery.search){
            this.mongooseQuery.find({
                $or : [
                    {title : {$regex : this.searchQuery.search , $options : "i"}},
                    {desc : {$regex : this.searchQuery.search , $options : "i"}} ,
                    {slug : {$regex : this.searchQuery.search , $options : "i"}} , 
                    {name : {$regex : this.searchQuery.search , $options : "i"}}

                ]
                
                })
        }
        return this
    }



}