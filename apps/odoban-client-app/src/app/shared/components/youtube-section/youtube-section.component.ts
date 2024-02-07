import { Component, Input, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'odoban-web-experience-youtube-section',
  templateUrl: './youtube-section.component.html',
  styleUrls: ['./youtube-section.component.scss'],
})
export class YoutubeSectionComponent implements OnInit{
  @Input() videoIds: string[] = [];
  currentVideoId!: SafeResourceUrl;

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit() {
    if (this.videoIds.length > 0) {
      this.currentVideoId = this.getSafeUrl(this.videoIds[0]);
    }
  }

  selectVideo(videoId: string) {
    this.currentVideoId = this.getSafeUrl(videoId);
  }

  getSafeUrl(videoId: string): SafeResourceUrl {
    const url = `https://www.youtube.com/embed/${videoId}`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}
