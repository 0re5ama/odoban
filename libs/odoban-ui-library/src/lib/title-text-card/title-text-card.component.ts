import { Component, Input } from '@angular/core';

@Component({
  selector: 'owe-title-text-card',
  templateUrl: './title-text-card.component.html',
  styleUrls: ['./title-text-card.component.scss'],
})
export class TitleTextCardComponent {
  @Input() title: string = 'Sample Scent';
  @Input() text: string[] = ['Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin feugiat feugiat urna, eu elementum arcu posuere sed. Nulla mi magna, tincidunt in dolor quis, luctus aliquam erat. Nulla libero arcu, commodo id mi et, auctor suscipit tortor. Sed mi enim, porta at ullamcorper quis, laoreet vel magna. Praesent vel nisi quis tortor posuere dictum. Fusce sodales hendrerit felis, sit amet dignissim tortor pellentesque vel. Vestibulum eu augue blandit tortor dapibus porttitor. Cras id dui sit amet lectus elementum fermentum. Quisque vel felis ac turpis tempor pulvinar. Phasellus vel consequat augue.',
    'Sed placerat neque diam, sit amet facilisis mauris faucibus quis. Nullam sed volutpat nibh. Etiam vel orci purus. Praesent et eleifend erat. Donec finibus tortor in tortor fermentum fermentum. Quisque vitae aliquam nulla. Nam rhoncus velit eget maximus lobortis.'];
  @Input() bgImageUrl: string = "";
  @Input() bgColor: string = '#601C87'
  @Input() fontColor: string = '#FFFFFF';
}
