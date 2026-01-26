class home_page{
    sofa="img[alt='Flori Patch Work Chair']"
    width='input[placeholder="Enter width"]'
    
    calculate="//button[normalize-space()='Calculate']"
    add_xpath="//button[normalize-space()='Add to Cart']"
    cart='.relative.inline-flex.items-center'
    proceed_xpath="//button[normalize-space()='Proceed to Checkout']"
    visit_xpath="//a[normalize-space()='Visit Cart']"
    ship_address="#address"
    ship_city="#city"
    ship_state="#state"
    ship_zip="#zip"
    ship_country="#country"
    ship_save_xpath="//button[normalize-space()='Save']"
    ship_default="#default-address"
    bill_address="#address"
    bill_city="#city"
    bill_state="#state"
    bill_zip="#zip"
    bill_country="#country"
    bill_save_xpath="//button[normalize-space()='Save']"
    bill_default="#default-address"
    hamburger='button[type="button"].items-center.justify-center.gap-2.whitespace-nowrap.transition-colors.h-9'
    category="body > div:nth-child(3) > nav:nth-child(2) > ul:nth-child(1) > li:nth-child(3) > div:nth-child(1)"
    fabrics_xpath="ul[data-active='true'] div:nth-child(2)"
    products="img[alt='NM Kingston 24426']"
    //Curtain
    curtain="label.p-4.border.gap-3.items-start.w-full:nth-of-type(2) > div > h5.mb-2"
    c_width="input[placeholder='Width']"
    c_height="input[placeholder='Height']"
     //width unit 
    unit_xpath="//button[normalize-space()='cm']"//jsut change the cm to m or mm or ft if you want to change the unit
    //lining only blackcoat as normal is the default
    blackcoat='div:nth-of-type(4) > .gap-4 > label.p-4.border.gap-3.justify-between.items-start.w-full:nth-of-type(2) > .gap-4'
    //style pits is not writeen as it is a default
    metal='div:nth-of-type(5) > .gap-4 > label.p-4.border.gap-3.justify-between.items-start.w-full:nth-of-type(2) > .gap-4 > div'


}
export default new home_page